import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { Metadata } from "next";

interface Props {
  params: { slug: string };
}

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    select: { slug: true },
    take: 100,
  });
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await prisma.product.findFirst({
    where: { slug: params.slug, isActive: true },
    select: { name: true, description: true, images: true, model: true },
  });
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description?.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description?.slice(0, 160),
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

async function getProduct(slug: string) {
  const product = await prisma.product.findFirst({
    where: { slug, isActive: true },
    include: {
      category: {
        include: { parent: { include: { parent: true } } },
      },
      brand: true,
      specs: { orderBy: [{ group: "asc" }, { sortOrder: "asc" }] },
    },
  });
  return product;
}

async function getRelated(categoryId: string, excludeId: string) {
  return prisma.product.findMany({
    where: { categoryId, id: { not: excludeId }, isActive: true },
    take: 4,
    select: {
      id: true,
      name: true,
      slug: true,
      model: true,
      images: true,
      price: true,
      priceMin: true,
      currency: true,
      isNew: true,
      isFeatured: true,
      category: { select: { name: true, slug: true } },
      brand: { select: { name: true } },
    },
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const product = await getProduct(params.slug);
  if (!product) notFound();

  // Fire and forget view count increment
  prisma.product
    .update({ where: { id: product.id }, data: { viewCount: { increment: 1 } } })
    .catch(() => {});

  const related = await getRelated(product.categoryId, product.id);

  return <ProductDetailClient product={product} related={related} />;
}
