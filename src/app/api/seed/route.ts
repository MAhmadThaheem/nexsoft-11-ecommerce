import { NextResponse } from 'next/server';
import dbConnect from '@/../lib/db';
import Product from '@/models/Product';
import { seedProducts } from '@/../lib/seed';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();

    // Clear existing products
    await Product.deleteMany({});

    // Insert seed products
    const inserted = await Product.insertMany(seedProducts);

    return NextResponse.json({
      success: true,
      message: `Successfully seeded ${inserted.length} products`,
      count: inserted.length,
    });
  } catch (error) {
    console.error('[GET /api/seed]', error);
    return NextResponse.json(
      { success: false, error: 'Seeding failed', details: String(error) },
      { status: 500 }
    );
  }
}
