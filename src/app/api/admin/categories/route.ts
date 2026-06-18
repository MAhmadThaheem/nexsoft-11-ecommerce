import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/adminAuth";
import dbConnect from "@/lib/db";
import Category from "@/models/Category";
import cloudinary from "@/lib/cloudinary";

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const categories = await Category.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(categories);
  } catch (err: any) {
    console.error("[GET /api/admin/categories]", err);
    return NextResponse.json({ message: "Failed to fetch categories" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const body = await request.json();

    if (!body.name) {
      return NextResponse.json({ message: "Category name is required" }, { status: 400 });
    }

    let imageUrl = body.image || "";

    // Check if image is a base64 string
    if (imageUrl && imageUrl.startsWith("data:image/")) {
      const uploadResponse = await cloudinary.uploader.upload(imageUrl, {
        folder: "nexsoft-ecommerce/categories"
      });
      imageUrl = uploadResponse.secure_url;
    }

    const category = await Category.create({
      name: body.name,
      slug: body.slug || undefined, // Mongoose schema pre-validate handles empty slug
      image: imageUrl
    });

    return NextResponse.json(category, { status: 201 });
  } catch (err: any) {
    console.error("[POST /api/admin/categories]", err);
    if (err.code === 11000) {
      return NextResponse.json({ message: "Category with this slug already exists" }, { status: 400 });
    }
    return NextResponse.json({ message: "Failed to create category" }, { status: 500 });
  }
}
