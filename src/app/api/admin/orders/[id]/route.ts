import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/adminAuth";
import dbConnect from "@/lib/db";
import Order from "@/models/Order";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const resolvedParams = await params;
    const body = await request.json();

    const updateData: any = {
      deliveryStatus: body.deliveryStatus
    };

    if (body.deliveryStatus === 'delivered') {
      updateData.isDelivered = true;
      updateData.deliveredAt = new Date();
    } else {
      updateData.isDelivered = false;
      updateData.deliveredAt = null;
    }

    const order = await Order.findByIdAndUpdate(
      resolvedParams.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (err: any) {
    console.error("[PUT /api/admin/orders/[id]]", err);
    return NextResponse.json({ message: "Failed to update order" }, { status: 500 });
  }
}
