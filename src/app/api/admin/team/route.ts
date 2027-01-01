import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import clientPromise from "@/lib/mongodb";
import { requireApiRole } from "@/lib/permissions";

const roles = ["SUPER_ADMIN", "ADMIN", "TEAM_MEMBER"] as const;

const createSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(100),
  role: z.enum(roles),
});

export async function GET() {
  const access = await requireApiRole(["SUPER_ADMIN", "ADMIN"]);
  if (access.error) return access.error;

  try {
    const client = await clientPromise;
    const db = client.db("digital_consultancies");

    const filter =
      access.user!.role === "SUPER_ADMIN"
        ? {}
        : { role: "TEAM_MEMBER" };

    const members = await db.collection("admin_users")
      .find(filter, {
        projection: {
          passwordHash: 0,
        },
      })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({
      success: true,
      data: members.map((member) => ({
        _id: member._id.toString(),
        name: member.name,
        email: member.email,
        role: member.role,
        active: member.active,
        createdAt: member.createdAt,
        lastLogin: member.lastLogin ?? null,
      })),
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to load team members." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const access = await requireApiRole(["SUPER_ADMIN", "ADMIN"]);
  if (access.error) return access.error;

  try {
    const body: unknown = await request.json();
    const parsed = createSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Please check the submitted details.", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    if (
      access.user!.role === "ADMIN" &&
      parsed.data.role !== "TEAM_MEMBER"
    ) {
      return NextResponse.json(
        { success: false, message: "Admins can create Team Member accounts only." },
        { status: 403 }
      );
    }

    const client = await clientPromise;
    const db = client.db("digital_consultancies");
    const email = parsed.data.email.toLowerCase();

    const existing = await db.collection("admin_users").findOne({ email });
    if (existing) {
      return NextResponse.json(
        { success: false, message: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const now = new Date();

    const result = await db.collection("admin_users").insertOne({
      name: parsed.data.name,
      email,
      passwordHash,
      role: parsed.data.role,
      active: true,
      createdAt: now,
      updatedAt: now,
      createdBy: access.user!.id,
    });

    await db.collection("audit_logs").insertOne({
      action: "TEAM_MEMBER_CREATED",
      targetId: result.insertedId.toString(),
      targetEmail: email,
      performedBy: access.user!.id,
      performedByName: access.user!.name,
      createdAt: now,
    });

    return NextResponse.json({
      success: true,
      message: "Team account created successfully.",
      data: {
        _id: result.insertedId.toString(),
        name: parsed.data.name,
        email,
        role: parsed.data.role,
        active: true,
      },
    }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to create the team account." },
      { status: 500 }
    );
  }
}
