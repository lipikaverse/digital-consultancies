import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { requireApiRole } from "@/lib/permissions";
import {
  getAdminResource,
  resourceConfig,
} from "@/lib/admin-resources";

type Context = {
  params: Promise<{ resource: string }>;
};

function serialize(record: Record<string, unknown>) {
  return {
    ...record,
    _id: record._id?.toString(),
  };
}

export async function GET(request: NextRequest, context: Context) {
  const { resource: resourceName } = await context.params;
  const resource = getAdminResource(resourceName);

  if (!resource) {
    return NextResponse.json({ success: false, message: "Unknown resource." }, { status: 404 });
  }

  const config = resourceConfig[resource];
  const access = await requireApiRole(config.roles);
  if (access.error) return access.error;

  const params = request.nextUrl.searchParams;
  const page = Math.max(1, Number(params.get("page")) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.get("limit")) || 25));
  const search = params.get("search")?.trim();
  const status = params.get("status");

  const filter: Record<string, unknown> = {};

  if (status) {
    const statusField = resource === "orders" ? "orderStatus" : "status";
    filter[statusField] = status;
  }

  if (search) {
    filter.$or = config.searchFields.map((field) => ({
      [field]: { $regex: search, $options: "i" },
    }));
  }

  if (access.user.role === "TEAM_MEMBER") {
    if (resource === "tasks" || resource === "files") {
      filter.assignedTo = access.user.id;
    }
  }

  try {
    const client = await clientPromise;
    const collection = client
      .db("digital_consultancies")
      .collection(config.collection);

    const [records, total] = await Promise.all([
      collection.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .toArray(),
      collection.countDocuments(filter),
    ]);

    return NextResponse.json({
      success: true,
      data: records.map((record) => serialize(record)),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Could not load records." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest, context: Context) {
  const { resource: resourceName } = await context.params;
  const resource = getAdminResource(resourceName);

  if (!resource) {
    return NextResponse.json({ success: false, message: "Unknown resource." }, { status: 404 });
  }

  const config = resourceConfig[resource];
  const access = await requireApiRole(["SUPER_ADMIN", "ADMIN"]);
  if (access.error) return access.error;

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = config.schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: "Please check the submitted fields.", errors: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const client = await clientPromise;
    const db = client.db("digital_consultancies");
    const now = new Date();

    const result = await db.collection(config.collection).insertOne({
      ...parsed.data,
      createdAt: now,
      updatedAt: now,
      createdBy: access.user.id,
      updatedBy: access.user.id,
    });

    await db.collection("audit_logs").insertOne({
      action: "CREATE",
      resource,
      recordId: result.insertedId.toString(),
      userId: access.user.id,
      createdAt: now,
    });

    return NextResponse.json(
      { success: true, id: result.insertedId.toString(), message: "Record created." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Could not create the record." },
      { status: 500 }
    );
  }
}
