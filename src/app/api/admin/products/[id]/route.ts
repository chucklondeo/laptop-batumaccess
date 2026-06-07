import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  nameZh: z.string().optional(),
  model: z.string().optional(),
  description: z.string().optional(),
  descriptionZh: z.string().optional(),
  features: z.array(z.string()).optional(),
  images: z.array(z.string()).optional(),
  videoUrl: z.string().optional().nullable(),
  price: z.number().optional().nullable(),
  priceMin: z.number().optional().nullable(),
  priceMax: z.number().optional().nullable(),
  currency: z.string().optional(),
  unit: z.string().optional(),
  moq: z.number().optional(),
  stock: z.number().optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  isNew: z.boolean().optional(),
  categoryId: z.string().optional(),
  brandId: z.string().optional().nullable(),
  tags: z.array(z.string()).optional(),
  specs: z
    .array(
      z.object({
        key: z.string(),
        keyZh: z.string().optional(),
        value: z.string(),
        unit: z.string().optional(),
        group: z.string().default("General"),
        sortOrder: z.number().default(0),
      })
    )
    .optional(),
});

async function requireAdmin() {
  const session = await auth();
  if (!session) return null;
  return session;
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { specs, ...data } = updateSchema.parse(body);

    const product = await prisma.product.update({
      where: { id: params.id },
      data: {
        ...data,
        ...(specs !== undefined && {
          specs: {
            deleteMany: {},
            create: specs,
          },
        }),
      },
    });

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Admin product update error:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.product.update({
    where: { id: params.id },
    data: { isActive: false },
  });

  return NextResponse.json({ success: true });
}
