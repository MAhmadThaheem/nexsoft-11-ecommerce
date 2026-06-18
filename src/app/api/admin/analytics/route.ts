import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/adminAuth";
import dbConnect from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();

    // 1. Top Metrics
    // Total Revenue (sum of totalPrice for paid orders)
    const revenueResult = await Order.aggregate([
      { $match: { isPaid: true } },
      { $group: { _id: null, totalRevenue: { $sum: "$totalPrice" } } }
    ]);
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    // Total Orders
    const totalOrders = await Order.countDocuments();

    // Total Products
    const totalProducts = await Product.countDocuments();

    // Total Users
    const totalUsers = await User.countDocuments();

    // 2. Chart Data: Revenue over the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const chartDataRaw = await Order.aggregate([
      { $match: { isPaid: true, createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          revenue: { $sum: "$totalPrice" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Fill missing days with 0
    const chartData = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const found = chartDataRaw.find((c: any) => c._id === dateStr);
      chartData.push({
        date: dateStr,
        revenue: found ? found.revenue : 0
      });
    }

    // 3. Recent Orders
    const recentOrders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    return NextResponse.json({
      metrics: {
        totalRevenue,
        totalOrders,
        totalProducts,
        totalUsers
      },
      chartData,
      recentOrders
    });
  } catch (err: any) {
    console.error("[GET /api/admin/analytics]", err);
    return NextResponse.json({ message: "Failed to fetch analytics" }, { status: 500 });
  }
}
