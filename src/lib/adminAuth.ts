import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "./auth";
import dbConnect from "./db";
import User from "@/models/User";

export async function adminAuth(request: NextRequest) {
  try {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return { user: null, error: NextResponse.json({ message: "Not authorized, no token" }, { status: 401 }) };
    }

    const token = authHeader.split(" ")[1];
    let decoded;
    try {
      decoded = verifyToken(token) as { id: string };
    } catch (e) {
      return { user: null, error: NextResponse.json({ message: "Not authorized, token failed" }, { status: 401 }) };
    }

    await dbConnect();
    const user = await User.findById(decoded.id).select("-password").lean();

    if (!user) {
      return { user: null, error: NextResponse.json({ message: "User not found" }, { status: 401 }) };
    }

    if (user.role !== "admin") {
      return { user: null, error: NextResponse.json({ message: "Not authorized as admin" }, { status: 403 }) };
    }

    return { user, error: null };
  } catch (error) {
    return { user: null, error: NextResponse.json({ message: "Server error in auth" }, { status: 500 }) };
  }
}
