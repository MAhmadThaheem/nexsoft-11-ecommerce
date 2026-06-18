import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/adminAuth";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const resolvedParams = await params;
    const body = await request.json();

    const user = await User.findById(resolvedParams.id);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    user.role = body.role || user.role;
    await user.save();

    return NextResponse.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (err: any) {
    console.error("[PUT /api/admin/users/[id]]", err);
    return NextResponse.json({ message: "Failed to update user" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const resolvedParams = await params;

    const user = await User.findById(resolvedParams.id);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    if (user.role === 'admin') {
      const adminCount = await User.countDocuments({ role: 'admin' });
      if (adminCount <= 1) {
        return NextResponse.json({ message: "Cannot delete the last admin account." }, { status: 400 });
      }
    }

    await User.findByIdAndDelete(resolvedParams.id);

    return NextResponse.json({ message: "User deleted successfully" });
  } catch (err: any) {
    console.error("[DELETE /api/admin/users/[id]]", err);
    return NextResponse.json({ message: "Failed to delete user" }, { status: 500 });
  }
}
