import { prisma } from "@/lib/prisma";
import { FolderTree, ChevronRight, Package } from "lucide-react";

async function getCategories() {
  return prisma.category.findMany({
    where: { parentId: null },
    include: {
      children: {
        include: {
          children: {
            include: { _count: { select: { products: true } } },
          },
          _count: { select: { products: true } },
        },
        orderBy: { sortOrder: "asc" },
      },
      _count: { select: { products: true } },
    },
    orderBy: { sortOrder: "asc" },
  });
}

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-50 flex items-center gap-2">
          <FolderTree className="h-5 w-5 text-blue-600" />
          <span className="font-medium text-gray-900">Category Tree</span>
        </div>
        <div className="p-5 space-y-2">
          {categories.map((cat) => (
            <div key={cat.id}>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100">
                <FolderTree className="h-4 w-4 text-blue-600 shrink-0" />
                <div className="flex-1">
                  <span className="font-semibold text-blue-900">{cat.name}</span>
                  <span className="text-xs text-blue-500 ml-2">/{cat.slug}</span>
                </div>
                <span className="flex items-center gap-1 text-xs text-blue-500">
                  <Package className="h-3.5 w-3.5" />
                  {cat._count.products}
                </span>
              </div>

              {cat.children.map((child) => (
                <div key={child.id} className="ml-6 mt-2">
                  <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50">
                    <ChevronRight className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                    <div className="flex-1">
                      <span className="font-medium text-gray-800 text-sm">{child.name}</span>
                      <span className="text-xs text-gray-400 ml-2">/{child.slug}</span>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Package className="h-3.5 w-3.5" />
                      {child._count.products}
                    </span>
                  </div>

                  {child.children.map((grandchild) => (
                    <div key={grandchild.id} className="ml-6 mt-1">
                      <div className="flex items-center gap-3 p-2.5 rounded-lg border border-gray-50 hover:bg-gray-50">
                        <ChevronRight className="h-3 w-3 text-gray-300 shrink-0" />
                        <div className="flex-1">
                          <span className="text-sm text-gray-600">{grandchild.name}</span>
                          <span className="text-xs text-gray-300 ml-2">/{grandchild.slug}</span>
                        </div>
                        <span className="flex items-center gap-1 text-xs text-gray-300">
                          <Package className="h-3 w-3" />
                          {grandchild._count.products}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
