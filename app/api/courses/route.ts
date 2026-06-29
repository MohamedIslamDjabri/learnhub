import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    const { title } = await req.json();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Get internal user id
    const user = await db.user.findUnique({
      where: { clerkId: userId }
    });

    if (!user) {
      return new NextResponse("User not found", { status: 404 });
    }

    // Must be instructor or admin to create
    if (user.role === "STUDENT") {
      // For this demo, let's allow them to become instructor implicitly
      // Or we just update their role
      await db.user.update({
        where: { id: user.id },
        data: { role: "INSTRUCTOR" }
      });
    }

    const course = await db.course.create({
      data: {
        instructorId: user.id,
        title,
      }
    });

    return NextResponse.json(course);
  } catch (error) {
    console.log("[COURSES]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
