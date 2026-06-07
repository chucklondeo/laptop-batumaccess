import { Suspense } from "react";
import { ProductsClient } from "@/components/products/ProductsClient";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Products — Smart Access & Parking Solutions",
  description:
    "Browse Batum Technology's full range of parking barriers, bollards, access control systems, and LPR cameras.",
};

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

export default async function ProductsPage() {
  const [categories, brands] = await Promise.all([getCategories(), getBrands()]);

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Page header */}
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-10">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Products
          </h1>
          <p className="text-gray-500">
            Professional access control and parking management solutions
          </p>
        </div>
      </div>

      <Suspense fallback={<div className="h-96 flex items-center justify-center text-gray-400">Loading...</div>}>
        <ProductsClient categories={categories} brands={brands} />
      </Suspense>
    </div>
  );
}
