import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Order from '@/models/Order';
import { verifyToken } from '@/lib/auth';

function getDecoded(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) return null;
  try {
    return verifyToken(authHeader.split(' ')[1]) as { id: string };
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const decoded = getDecoded(req);
    if (!decoded) return NextResponse.json({ message: 'Not authorized' }, { status: 401 });

    await connectToDatabase();

    const { items, shippingDetails, paymentMethod, totalAmount } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ message: 'No order items' }, { status: 400 });
    }

    const order = await Order.create({
      user: decoded.id,
      items,
      shippingDetails,
      paymentMethod,
      totalAmount,
      paymentStatus: 'pending',
      deliveryStatus: 'processing',
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error: unknown) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Server error' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const decoded = getDecoded(req);
    if (!decoded) return NextResponse.json({ message: 'Not authorized' }, { status: 401 });

    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const isAdminMode = searchParams.get('admin') === 'true';

    const orders = isAdminMode
      ? await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 })
      : await Order.find({ user: decoded.id }).sort({ createdAt: -1 });

    return NextResponse.json(orders);
  } catch (error: unknown) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Server error' },
      { status: 500 }
    );
  }
}
