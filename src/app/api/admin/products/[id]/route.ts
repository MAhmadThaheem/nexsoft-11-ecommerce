import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/adminAuth";
import dbConnect from "@/lib/db";
import Product from "@/models/Product";
import cloudinary from "@/lib/cloudinary";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const resolvedParams = await params;
    const body = await request.json();

    let mainImageUrl = body.mainImage;

    // Check if mainImage is a base64 string
    if (mainImageUrl && mainImageUrl.startsWith("data:image/")) {
      const uploadResponse = await cloudinary.uploader.upload(mainImageUrl, {
        folder: "nexsoft-ecommerce/products"
      });
      mainImageUrl = uploadResponse.secure_url;
    }

    const product = await Product.findByIdAndUpdate(
      resolvedParams.id,
      {
        title: body.title,
        slug: body.slug,
        description: body.description,
        price: body.price,
        discountPrice: body.discountPrice,
        mainImage: mainImageUrl,
        imageGallery: body.imageGallery,
        category: body.category,
        brand: body.brand,
        stock: body.stock
      },
      { new: true, runValidators: true }
    );

    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (err: any) {
    console.error("[PUT /api/admin/products/[id]]", err);
    if (err.code === 11000) {
      return NextResponse.json({ message: "Product with this slug already exists" }, { status: 400 });
    }
    return NextResponse.json({ message: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = await adminAuth(request);
    if (error) return error;

    await dbConnect();
    const resolvedParams = await params;

    const product = await Product.findByIdAndDelete(resolvedParams.id);

    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (err: any) {
    console.error("[DELETE /api/admin/products/[id]]", err);
    return NextResponse.json({ message: "Failed to delete product" }, { status: 500 });
  }
}
