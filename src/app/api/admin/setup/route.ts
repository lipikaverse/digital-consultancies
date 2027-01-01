
import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import clientPromise from "@/lib/mongodb";


const setupSchema = z.object({
  setupSecret: z.string().min(32),
  hardik: z.object({
    name: z.string().min(2).max(100),
    email: z.string().email().max(254),
    password: z.string().min(12).max(128),
  }),
  lipika: z.object({
    name: z.string().min(2).max(100),
    email: z.string().email().max(254),
    password: z.string().min(12).max(128),
  }),
});

function validSecret(provided: string, expected: string) {
  const providedBuffer = Buffer.from(provided.trim());
  const expectedBuffer = Buffer.from(expected.trim());

  const matches =
    providedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(providedBuffer, expectedBuffer);

  console.log("[Setup diagnostic]", {
    providedLength: providedBuffer.length,
    expectedLength: expectedBuffer.length,
    matches,
  });

  return matches;
}

export async function POST(request: Request) {
  try {
    const expectedSecret = process.env.SETUP_SECRET;

    if (!expectedSecret) {
      return NextResponse.json(
        { error: "Setup is not configured." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const parsed = setupSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid setup information." },
        { status: 400 }
      );
    }

    if (!validSecret(parsed.data.setupSecret, expectedSecret)) {
      return NextResponse.json(
        { error: "Unauthorized setup request." },
        { status: 403 }
      );
    }

    const hardikEmail = parsed.data.hardik.email.trim().toLowerCase();
    const lipikaEmail = parsed.data.lipika.email.trim().toLowerCase();

    if (hardikEmail === lipikaEmail) {
      return NextResponse.json(
        { error: "The two accounts must have different email addresses." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("digital_consultancies");
    const users = db.collection("admin_users");
    const setupLocks = db.collection("system_locks");

    await users.createIndex({ email: 1 }, { unique: true });

    const hardikHash = await bcrypt.hash(parsed.data.hardik.password, 12);
    const lipikaHash = await bcrypt.hash(parsed.data.lipika.password, 12);

    const session = client.startSession();

    try {
      await session.withTransaction(async () => {
        const existingUsers = await users.countDocuments({}, { session });

        if (existingUsers > 0) {
          throw new Error("SETUP_ALREADY_COMPLETED");
        }

        await setupLocks.insertOne(
          {
            lockName: "initial_admin_setup",
            completedAt: new Date(),
          },
          { session }
        );

        const now = new Date();

        await users.insertMany(
          [
            {
              name: parsed.data.hardik.name.trim(),
              email: hardikEmail,
              passwordHash: hardikHash,
              role: "SUPER_ADMIN",
              active: true,
              createdAt: now,
              updatedAt: now,
            },
            {
              name: parsed.data.lipika.name.trim(),
              email: lipikaEmail,
              passwordHash: lipikaHash,
              role: "ADMIN",
              active: true,
              createdAt: now,
              updatedAt: now,
            },
          ],
          { session }
        );
      });

      return NextResponse.json({
        success: true,
        message: "Initial administrator accounts created successfully.",
      });
    } finally {
      await session.endSession();
    }
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "SETUP_ALREADY_COMPLETED"
    ) {
      return NextResponse.json(
        { error: "Initial setup has already been completed." },
        { status: 409 }
      );
    }

    console.error("Initial admin setup failed.");

    return NextResponse.json(
      { error: "Unable to complete initial setup." },
      { status: 500 }
    );
  }
}
