import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/adminAuth";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    // Exclude passwords
    const users = await User.find().select("-password").sort({ createdAt: -1 }).lean();
      
    return NextResponse.json(users);
  } catch (err: any) {
    console.error("[GET /api/admin/users]", err);
    return NextResponse.json({ message: "Failed to fetch users" }, { status: 500 });
  }
}
