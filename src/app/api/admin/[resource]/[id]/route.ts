import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import { requireApiRole } from "@/lib/permissions";
import {
  getAdminResource,
  resourceConfig,
} from "@/lib/admin-resources";

type Context = {
  params: Promise<{ resource: string; id: string }>;
};

export async function GET(_request: NextRequest, context: Context) {
  const { resource: resourceName, id } = await context.params;
  const resource = getAdminResource(resourceName);

  if (!resource || !ObjectId.isValid(id)) {
    return NextResponse.json({ success: false, message: "Record not found." }, { status: 404 });
  }

  const config = resourceConfig[resource];
  const access = await requireApiRole(config.roles);
  if (access.error) return access.error;

  try {
    const client = await clientPromise;
    const record = await client
      .db("digital_consultancies")
      .collection(config.collection)
      .findOne({ _id: new ObjectId(id) });

    if (!record) {
      return NextResponse.json({ success: false, message: "Record not found." }, { status: 404 });
    }

    if (
      access.user.role === "TEAM_MEMBER" &&
      (resource === "tasks" || resource === "files") &&
      record.assignedTo !== access.user.id
    ) {
      return NextResponse.json({ success: false, message: "You do not have access to this record." }, { status: 403 });
    }

    return NextResponse.json({
      success: true,
      data: { ...record, _id: record._id.toString() },
    });
  } catch {
    return NextResponse.json({ success: false, message: "Could not load the record." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest, context: Context) {
  const { resource: resourceName, id } = await context.params;
  const resource = getAdminResource(resourceName);

  if (!resource || !ObjectId.isValid(id)) {
    return NextResponse.json({ success: false, message: "Record not found." }, { status: 404 });
  }

  const config = resourceConfig[resource];
  const access = await requireApiRole(config.roles);
  if (access.error) return access.error;

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = config.schema.partial().safeParse(body);

  if (!parsed.success || Object.keys(parsed.data ?? {}).length === 0) {
    return NextResponse.json(
      { success: false, message: "Please submit at least one valid field.", errors: parsed.success ? undefined : parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const client = await clientPromise;
    const db = client.db("digital_consultancies");
    const collection = db.collection(config.collection);
    const objectId = new ObjectId(id);
    const existing = await collection.findOne({ _id: objectId });

    if (!existing) {
      return NextResponse.json({ success: false, message: "Record not found." }, { status: 404 });
    }

    if (
      access.user.role === "TEAM_MEMBER" &&
      (resource === "tasks" || resource === "files") &&
      existing.assignedTo !== access.user.id
    ) {
      return NextResponse.json({ success: false, message: "You do not have access to this record." }, { status: 403 });
    }

    if (
      access.user.role === "TEAM_MEMBER" &&
      resource === "tasks" &&
      "assignedTo" in parsed.data &&
      parsed.data.assignedTo !== access.user.id
    ) {
      return NextResponse.json({ success: false, message: "You cannot reassign your task." }, { status: 403 });
    }

    const now = new Date();

    await collection.updateOne(
      { _id: objectId },
      {
        $set: {
          ...parsed.data,
          updatedAt: now,
          updatedBy: access.user.id,
        },
      }
    );

    await db.collection("audit_logs").insertOne({
      action: "UPDATE",
      resource,
      recordId: id,
      userId: access.user.id,
      createdAt: now,
    });

    return NextResponse.json({ success: true, message: "Record updated." });
  } catch {
    return NextResponse.json({ success: false, message: "Could not update the record." }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: Context) {
  const { resource: resourceName, id } = await context.params;
  const resource = getAdminResource(resourceName);

  if (!resource || !ObjectId.isValid(id)) {
    return NextResponse.json({ success: false, message: "Record not found." }, { status: 404 });
  }

  const access = await requireApiRole(["SUPER_ADMIN"]);
  if (access.error) return access.error;

  try {
    const client = await clientPromise;
    const db = client.db("digital_consultancies");
    const result = await db.collection(resourceConfig[resource].collection)
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, message: "Record not found." }, { status: 404 });
    }

    await db.collection("audit_logs").insertOne({
      action: "DELETE",
      resource,
      recordId: id,
      userId: access.user.id,
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true, message: "Record deleted." });
  } catch {
    return NextResponse.json({ success: false, message: "Could not delete the record." }, { status: 500 });
  }
}
