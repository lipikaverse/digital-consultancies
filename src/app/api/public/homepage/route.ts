
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;

    const records = await client
      .db("digital_consultancies")
      .collection("cms_pages")
      .find(
        {
          status: "PUBLISHED",
          key: { $regex: "^homepage\\." },
        },
        {
          projection: {
            _id: 0,
            key: 1,
            title: 1,
            content: 1,
            updatedAt: 1,
          },
        }
      )
      .sort({ updatedAt: -1 })
      .toArray();

    const content: Record<
      string,
      { title: string; content: string }
    > = {};

    for (const record of records) {
      if (
        typeof record.key !== "string" ||
        typeof record.title !== "string" ||
        typeof record.content !== "string"
      ) {
        continue;
      }

      if (!content[record.key]) {
        content[record.key] = {
          title: record.title,
          content: record.content,
        };
      }
    }

    return NextResponse.json(
      {
        success: true,
        data: content,
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Public homepage content error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Homepage content is temporarily unavailable.",
      },
      { status: 500 }
    );
  }
}
