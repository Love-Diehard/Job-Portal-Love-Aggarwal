import { NextResponse } from "next/server";
import db from "@/services/prisma";
import { ObjectId } from "mongodb";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { jobId, userId } = body;

    console.log("Received:", { jobId, userId });

    if (!jobId || !userId) {
      return NextResponse.json(
        { success: false, message: "Missing jobId or userId" },
        { status: 400 }
      );
    }

    const jobExists = await db.job.findUnique({
      where: { id: new ObjectId(jobId).toHexString() },
    });

    const userExists = await db.user.findUnique({
      where: { id: new ObjectId(userId).toHexString() },
    });

    if (!jobExists || !userExists) {
      return NextResponse.json(
        { success: false, message: "Invalid jobId or userId" },
        { status: 404 }
      );
    }

    const application = await db.jobApplication.create({
      data: {
        jobId: new ObjectId(jobId).toHexString(),
        userId: new ObjectId(userId).toHexString(),
      },
    });

    return NextResponse.json({ success: true, application });
  } catch (err: any) {
    console.error("❌ Error in POST /api/job/apply:", err); // log full error
    return NextResponse.json(
      { success: false, message: "Internal server error", error: err.message },
      { status: 500 }
    );
  }
}
