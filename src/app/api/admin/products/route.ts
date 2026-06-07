import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { slugify } from "@/lib/utils";

const productSchema = z.object({
  name: z.string().min(1),
  nameZh: z.string().optional(),
  model: z.string().optional(),
  description: z.string().optional(),
  descriptionZh: z.string().optional(),
  features: z.array(z.string()).default([]),
  images: z.array(z.string()).default([]),
  videoUrl: z.string().url().optional().or(z.literal("")),
  price: z.number().optional(),
  priceMin: z.number().optional(),
  priceMax: z.number().optional(),
  currency: z.string().default("USD"),
  unit: z.string().default("unit"),
  moq: z.number().default(1),
  stock: z.number().default(0),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  isNew: z.boolean().default(false),
  categoryId: z.string(),
  brandId: z.string().optional(),
  tags: z.array(z.string()).default([]),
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
    .default([]),
});

async function requireAdmin(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export async function GET(req: NextRequest) {
  const authError = await requireAdmin(req);
  if (authError) return authError;

  const { searchParams } = req.nextUrl;
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const search = searchParams.get("search") || "";

  const where = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" as const } },
          { model: { contains: search, mode: "insensitive" as const } },
        ],
      }
    : {};

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { updatedAt: "desc" },
      include: {
        category: { select: { name: true } },
        brand: { select: { name: true } },
      },
    }),
    prisma.product.count({ where }),
  ]);

  return NextResponse.json({ products, total, page, limit });
}

export async function POST(req: NextRequest) {
  const authError = await requireAdmin(req);
  if (authError) return authError;

  try {
    const body = await req.json();
    const data = productSchema.parse(body);
    const { specs, ...productData } = data;

    const slug = slugify(productData.name);

    const product = await prisma.product.create({
      data: {
        ...productData,
        slug,
        videoUrl: productData.videoUrl || null,
        brandId: productData.brandId || null,
        specs: {
          create: specs,
        },
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation failed", details: error.errors }, { status: 400 });
    }
    console.error("Admin product create error:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
