import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/adminAuth";
import dbConnect from "@/lib/db";
import Order from "@/models/Order";
import User from "@/models/User"; // Ensure it's imported

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .lean();
      
    return NextResponse.json(orders);
  } catch (err: any) {
    console.error("[GET /api/admin/orders]", err);
    return NextResponse.json({ message: "Failed to fetch orders" }, { status: 500 });
  }
}
