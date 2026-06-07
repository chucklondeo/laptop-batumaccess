import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { StatsSection } from "@/components/home/StatsSection";
import { CtaSection } from "@/components/home/CtaSection";
import { prisma } from "@/lib/prisma";

export const revalidate = 60;

async function getData() {
  const [featuredProducts, categories] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true, isFeatured: true },
      take: 6,
      include: {
        category: { select: { name: true, slug: true } },
        brand: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({
      where: { parentId: null },
      include: {
        children: {
          include: { _count: { select: { products: true } } },
          orderBy: { sortOrder: "asc" },
          take: 4,
        },
        _count: { select: { products: true } },
      },
      orderBy: { sortOrder: "asc" },
      take: 5,
    }),
  ]);
  return { featuredProducts, categories };
}

export default async function HomePage() {
  const { featuredProducts, categories } = await getData();

  return (
    <>
      <HeroSection />
      <StatsSection />
      <CategoryShowcase categories={categories} />
      <FeaturedProducts products={featuredProducts} />
      <WhyChooseUs />
      <CtaSection />
    </>
  );
}
