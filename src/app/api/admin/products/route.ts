import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/adminAuth";
import dbConnect from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import cloudinary from "@/lib/cloudinary";

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    // Populate category to get name/slug instead of just ObjectId
    const products = await Product.find()
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .lean();
      
    return NextResponse.json(products);
  } catch (err: any) {
    console.error("[GET /api/admin/products]", err);
    return NextResponse.json({ message: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const body = await request.json();

    let mainImageUrl = body.mainImage;

    // Check if mainImage is a base64 string
    if (mainImageUrl && mainImageUrl.startsWith("data:image/")) {
      const uploadResponse = await cloudinary.uploader.upload(mainImageUrl, {
        folder: "nexsoft-ecommerce/products"
      });
      mainImageUrl = uploadResponse.secure_url;
    }

    const product = await Product.create({
      title: body.title,
      slug: body.slug || undefined,
      description: body.description,
      price: body.price,
      discountPrice: body.discountPrice || undefined,
      mainImage: mainImageUrl,
      imageGallery: body.imageGallery || [],
      category: body.category, // Should be ObjectId of category
      brand: body.brand,
      stock: body.stock
    });

    return NextResponse.json(product, { status: 201 });
  } catch (err: any) {
    console.error("[POST /api/admin/products]", err);
    if (err.code === 11000) {
      return NextResponse.json({ message: "Product with this slug already exists" }, { status: 400 });
    }
    return NextResponse.json({ message: "Failed to create product" }, { status: 500 });
  }
}
