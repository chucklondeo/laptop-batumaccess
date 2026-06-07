import { ChevronRight, LayoutGrid } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

interface Category {
  id: string;
  name: string;
  slug: string;
  children: Array<{
    id: string;
    name: string;
    slug: string;
    _count: { products: number };
  }>;
  _count: { products: number };
}

const categoryIcons: Record<string, string> = {
  barriers: "🚧",
  bollards: "🔒",
  "access-control": "🔑",
  "parking-systems": "🅿️",
};

export function CategoryShowcase({ categories }: { categories: Category[] }) {
  const t = useTranslations("categories");

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-blue-600 text-sm font-medium mb-3">
            <LayoutGrid className="h-4 w-4" />
            {t("sectionLabel")}
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{t("title")}</h2>
          <p className="text-gray-500 max-w-xl mx-auto">{t("description")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories
            .filter((c) => c.slug !== "products")
            .map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}` as "/"}
                className="group relative p-6 rounded-2xl border border-gray-100 bg-white hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{categoryIcons[category.slug] || "📦"}</div>
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  {category._count.products} {t("products")}
                </p>
                {category.children.length > 0 && (
                  <ul className="space-y-1 mb-4">
                    {category.children.slice(0, 3).map((child) => (
                      <li key={child.id} className="text-xs text-gray-500 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                        {child.name}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex items-center gap-1 text-xs text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  View all <ChevronRight className="h-3 w-3" />
                </div>
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-blue-50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-600 text-sm font-medium transition-colors"
          >
            {t("viewAll")}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
