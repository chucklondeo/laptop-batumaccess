"use client";

import { useRouter } from "next/navigation";
import { ReadonlyURLSearchParams } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

interface Category {
  id: string;
  name: string;
  slug: string;
  children: Array<{
    id: string;
    name: string;
    slug: string;
    children: Array<{ id: string; name: string; slug: string }>;
  }>;
}

interface Brand {
  id: string;
  name: string;
  slug: string;
}

interface ProductFilterProps {
  categories: Category[];
  brands: Brand[];
  searchParams: ReadonlyURLSearchParams;
  onFilterChange?: () => void;
}

export function ProductFilter({
  categories,
  brands,
  searchParams,
  onFilterChange,
}: ProductFilterProps) {
  const t = useTranslations("products");
  const router = useRouter();
  const [expandedCats, setExpandedCats] = useState<Set<string>>(new Set());
  const [priceMin, setPriceMin] = useState(searchParams.get("priceMin") || "");
  const [priceMax, setPriceMax] = useState(searchParams.get("priceMax") || "");

  const currentCategory = searchParams.get("category");
  const currentBrand = searchParams.get("brand");

  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    router.push(`?${params}`);
    onFilterChange?.();
  };

  const applyPrice = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (priceMin) params.set("priceMin", priceMin);
    else params.delete("priceMin");
    if (priceMax) params.set("priceMax", priceMax);
    else params.delete("priceMax");
    params.delete("page");
    router.push(`?${params}`);
    onFilterChange?.();
  };

  const filteredCategories = categories.filter((c) => c.slug !== "products");

  return (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">{t("category")}</h3>
        <div className="space-y-1">
          <button
            onClick={() => updateParam("category", null)}
            className={cn(
              "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
              !currentCategory ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-600 hover:bg-gray-50"
            )}
          >
            {t("allProducts")}
          </button>

          {filteredCategories.map((cat) => (
            <div key={cat.id}>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => updateParam("category", cat.slug)}
                  className={cn(
                    "flex-1 text-left px-3 py-2 rounded-lg text-sm transition-colors",
                    currentCategory === cat.slug ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  {cat.name}
                </button>
                {cat.children.length > 0 && (
                  <button
                    onClick={() =>
                      setExpandedCats((prev) => {
                        const next = new Set(prev);
                        next.has(cat.slug) ? next.delete(cat.slug) : next.add(cat.slug);
                        return next;
                      })
                    }
                    className="p-1 text-gray-400 hover:text-gray-600"
                  >
                    {expandedCats.has(cat.slug) ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                  </button>
                )}
              </div>
              {expandedCats.has(cat.slug) && cat.children.length > 0 && (
                <div className="ml-3 mt-1 space-y-1">
                  {cat.children.map((child) => (
                    <div key={child.id}>
                      <button
                        onClick={() => updateParam("category", child.slug)}
                        className={cn(
                          "w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors",
                          currentCategory === child.slug ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-500 hover:bg-gray-50"
                        )}
                      >
                        {child.name}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100" />

      {/* Brands */}
      {brands.length > 0 && (
        <>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">{t("brand")}</h3>
            <div className="space-y-1">
              <button
                onClick={() => updateParam("brand", null)}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                  !currentBrand ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-600 hover:bg-gray-50"
                )}
              >
                {t("allBrands")}
              </button>
              {brands.map((brand) => (
                <button
                  key={brand.id}
                  onClick={() => updateParam("brand", brand.slug)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                    currentBrand === brand.slug ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  {brand.name}
                </button>
              ))}
            </div>
          </div>
          <div className="border-t border-gray-100" />
        </>
      )}

      {/* Price range */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">{t("priceRange")}</h3>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
          />
          <span className="text-gray-400 text-sm shrink-0">–</span>
          <input
            type="number"
            placeholder="Max"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
          />
        </div>
        <button
          onClick={applyPrice}
          className="mt-2 w-full px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
        >
          {t("apply")}
        </button>
      </div>
    </div>
  );
}
