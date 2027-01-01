import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;

    await client.db("digital_consultancies").command({ ping: 1 });

    return NextResponse.json({
      success: true,
      message: "MongoDB connected successfully!",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "MongoDB connection failed. Check your server terminal.",
      },
      { status: 500 }
    );
  }
}