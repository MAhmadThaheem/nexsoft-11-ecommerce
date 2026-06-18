import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/adminAuth";
import dbConnect from "@/lib/db";
import Category from "@/models/Category";
import cloudinary from "@/lib/cloudinary";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const resolvedParams = await params;
    const body = await request.json();

    let imageUrl = body.image;

    // Check if image is a base64 string
    if (imageUrl && imageUrl.startsWith("data:image/")) {
      const uploadResponse = await cloudinary.uploader.upload(imageUrl, {
        folder: "nexsoft-ecommerce/categories"
      });
      imageUrl = uploadResponse.secure_url;
    }

    const category = await Category.findByIdAndUpdate(
      resolvedParams.id,
      {
        name: body.name,
        slug: body.slug,
        image: imageUrl,
      },
      { new: true, runValidators: true }
    );

    if (!category) {
      return NextResponse.json({ message: "Category not found" }, { status: 404 });
    }

    return NextResponse.json(category);
  } catch (err: any) {
    console.error("[PUT /api/admin/categories/[id]]", err);
    if (err.code === 11000) {
      return NextResponse.json({ message: "Category with this slug already exists" }, { status: 400 });
    }
    return NextResponse.json({ message: "Failed to update category" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const resolvedParams = await params;

    const category = await Category.findByIdAndDelete(resolvedParams.id);

    if (!category) {
      return NextResponse.json({ message: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Category deleted successfully" });
  } catch (err: any) {
    console.error("[DELETE /api/admin/categories/[id]]", err);
    return NextResponse.json({ message: "Failed to delete category" }, { status: 500 });
  }
}
