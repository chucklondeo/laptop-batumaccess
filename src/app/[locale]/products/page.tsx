import { Suspense } from "react";
import { ProductsClient } from "@/components/products/ProductsClient";
import { prisma } from "@/lib/prisma";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });
  return { title: t("title"), description: t("description") };
}

async function getCategories() {
  return prisma.category.findMany({
    where: { parentId: null },
    include: {
      children: {
        include: { children: true },
        orderBy: { sortOrder: "asc" },
      },
    },
    orderBy: { sortOrder: "asc" },
  });
}

async function getBrands() {
  return prisma.brand.findMany({ orderBy: { name: "asc" } });
}

export default async function ProductsPage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });
  const [categories, brands] = await Promise.all([getCategories(), getBrands()]);

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-10">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{t("title")}</h1>
          <p className="text-gray-500">{t("description")}</p>
        </div>
      </div>
      <Suspense fallback={<div className="h-96 flex items-center justify-center text-gray-400">{t("loadingMore")}</div>}>
        <ProductsClient categories={categories} brands={brands} />
      </Suspense>
    </div>
  );
}
