import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const querySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(48).default(12),
  category: z.string().optional(),
  brand: z.string().optional(),
  search: z.string().optional(),
  sort: z.enum(["price_asc", "price_desc", "newest", "popular"]).default("newest"),
  priceMin: z.coerce.number().optional(),
  priceMax: z.coerce.number().optional(),
  featured: z.coerce.boolean().optional(),
  isNew: z.coerce.boolean().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const params = querySchema.parse(Object.fromEntries(searchParams));

    const where: Record<string, unknown> = { isActive: true };

    if (params.category) {
      // Support slug-based category lookup including children
      const category = await prisma.category.findUnique({
        where: { slug: params.category },
        include: { children: { include: { children: true } } },
      });
      if (category) {
        const ids = [
          category.id,
          ...category.children.map((c) => c.id),
          ...category.children.flatMap((c) => c.children.map((cc) => cc.id)),
        ];
        where.categoryId = { in: ids };
      }
    }

    if (params.brand) {
      const brand = await prisma.brand.findUnique({ where: { slug: params.brand } });
      if (brand) where.brandId = brand.id;
    }

    if (params.search) {
      where.OR = [
        { name: { contains: params.search, mode: "insensitive" } },
        { nameZh: { contains: params.search, mode: "insensitive" } },
        { model: { contains: params.search, mode: "insensitive" } },
        { tags: { has: params.search.toLowerCase() } },
      ];
    }

    if (params.priceMin !== undefined || params.priceMax !== undefined) {
      where.price = {};
      if (params.priceMin !== undefined) (where.price as Record<string, number>).gte = params.priceMin;
      if (params.priceMax !== undefined) (where.price as Record<string, number>).lte = params.priceMax;
    }

    if (params.featured !== undefined) where.isFeatured = params.featured;
    if (params.isNew !== undefined) where.isNew = params.isNew;

    const orderBy: Record<string, string> = {
      price_asc: "price",
      price_desc: "price",
      newest: "createdAt",
      popular: "viewCount",
    };
    const orderDir = params.sort === "price_asc" ? "asc" : params.sort === "price_desc" ? "desc" : "desc";

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy: { [orderBy[params.sort]]: orderDir },
        skip: (params.page - 1) * params.limit,
        take: params.limit,
        include: {
          category: { select: { id: true, name: true, slug: true } },
          brand: { select: { id: true, name: true, slug: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    return NextResponse.json({
      products,
      pagination: {
        page: params.page,
        limit: params.limit,
        total,
        totalPages: Math.ceil(total / params.limit),
        hasMore: params.page * params.limit < total,
      },
    });
  } catch (error) {
    console.error("Products API error:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
