import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { z } from "zod";
import bcrypt from "bcryptjs";
import clientPromise from "@/lib/mongodb";
import { requireApiRole } from "@/lib/permissions";

const roles = ["SUPER_ADMIN", "ADMIN", "TEAM_MEMBER"] as const;

const updateSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  email: z.string().trim().email().max(160).optional(),
  password: z.string().min(8).max(100).optional(),
  role: z.enum(roles).optional(),
  active: z.boolean().optional(),
}).refine((value) => Object.keys(value).length > 0, {
  message: "Provide at least one field to update.",
});

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  const access = await requireApiRole(["SUPER_ADMIN", "ADMIN"]);
  if (access.error) return access.error;

  try {
    const { id } = await context.params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid team member ID." },
        { status: 400 }
      );
    }

    const parsed = updateSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Please check the submitted details.", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("digital_consultancies");
    const collection = db.collection("admin_users");
    const targetId = new ObjectId(id);

    const target = await collection.findOne({ _id: targetId });

    if (!target) {
      return NextResponse.json(
        { success: false, message: "Team account not found." },
        { status: 404 }
      );
    }

    if (
      access.user!.role === "ADMIN" &&
      target.role !== "TEAM_MEMBER"
    ) {
      return NextResponse.json(
        { success: false, message: "You cannot modify this administrator account." },
        { status: 403 }
      );
    }

    if (
      access.user!.role === "ADMIN" &&
      parsed.data.role &&
      parsed.data.role !== "TEAM_MEMBER"
    ) {
      return NextResponse.json(
        { success: false, message: "Admins cannot promote team accounts." },
        { status: 403 }
      );
    }

    if (
      target._id.toString() === access.user!.id &&
      (parsed.data.active === false || parsed.data.role !== undefined)
    ) {
      return NextResponse.json(
        { success: false, message: "You cannot deactivate or change your own role." },
        { status: 400 }
      );
    }

    const update: Record<string, unknown> = {
      updatedAt: new Date(),
      updatedBy: access.user!.id,
    };

    if (parsed.data.name !== undefined) update.name = parsed.data.name;
    if (parsed.data.role !== undefined) update.role = parsed.data.role;
    if (parsed.data.active !== undefined) update.active = parsed.data.active;

    if (parsed.data.email !== undefined) {
      const email = parsed.data.email.toLowerCase();
      const duplicate = await collection.findOne({
        email,
        _id: { $ne: targetId },
      });

      if (duplicate) {
        return NextResponse.json(
          { success: false, message: "Another account already uses this email." },
          { status: 409 }
        );
      }

      update.email = email;
    }

    if (parsed.data.password) {
      update.passwordHash = await bcrypt.hash(parsed.data.password, 12);
    }

    await collection.updateOne({ _id: targetId }, { $set: update });

    await db.collection("audit_logs").insertOne({
      action: "TEAM_MEMBER_UPDATED",
      targetId: id,
      performedBy: access.user!.id,
      performedByName: access.user!.name,
      changedFields: Object.keys(parsed.data).filter((key) => key !== "password"),
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Team account updated successfully.",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to update the team account." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const access = await requireApiRole(["SUPER_ADMIN"]);
  if (access.error) return access.error;

  try {
    const { id } = await context.params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid team member ID." },
        { status: 400 }
      );
    }

    if (id === access.user!.id) {
      return NextResponse.json(
        { success: false, message: "You cannot delete your own account." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("digital_consultancies");
    const targetId = new ObjectId(id);

    const target = await db.collection("admin_users").findOne({ _id: targetId });

    if (!target) {
      return NextResponse.json(
        { success: false, message: "Team account not found." },
        { status: 404 }
      );
    }

    await db.collection("admin_users").deleteOne({ _id: targetId });

    await db.collection("audit_logs").insertOne({
      action: "TEAM_MEMBER_DELETED",
      targetId: id,
      targetEmail: target.email,
      performedBy: access.user!.id,
      performedByName: access.user!.name,
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Team account deleted successfully.",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to delete the team account." },
      { status: 500 }
    );
  }
}
