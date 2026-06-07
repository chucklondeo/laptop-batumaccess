import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendInquiryEmail } from "@/lib/email";
import { z } from "zod";

const inquirySchema = z.object({
  company: z.string().min(1, "Company name is required"),
  contactName: z.string().min(1, "Contact name is required"),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().optional(),
  items: z
    .array(
      z.object({
        productId: z.string(),
        quantity: z.number().min(1),
        note: z.string().optional(),
      })
    )
    .min(1, "At least one product is required"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = inquirySchema.parse(body);

    // Verify all products exist
    const productIds = data.items.map((i) => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, isActive: true },
      select: { id: true, name: true, model: true },
    });

    if (products.length !== productIds.length) {
      return NextResponse.json({ error: "One or more products not found" }, { status: 400 });
    }

    const productMap = new Map(products.map((p) => [p.id, p]));

    const inquiry = await prisma.inquiry.create({
      data: {
        company: data.company,
        contactName: data.contactName,
        phone: data.phone,
        email: data.email,
        message: data.message,
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            note: item.note,
          })),
        },
      },
      include: {
        items: { include: { product: { select: { name: true, model: true } } } },
      },
    });

    // Send email (non-blocking)
    sendInquiryEmail({
      company: data.company,
      contactName: data.contactName,
      phone: data.phone,
      email: data.email,
      message: data.message,
      items: data.items.map((item) => {
        const product = productMap.get(item.productId);
        return {
          productName: product?.name || "Unknown",
          model: product?.model,
          quantity: item.quantity,
          note: item.note,
        };
      }),
    }).catch(console.error);

    return NextResponse.json({
      success: true,
      inquiryId: inquiry.id,
      message: "Inquiry submitted successfully. We will contact you within 24 hours.",
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Inquiry API error:", error);
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 });
  }
}
