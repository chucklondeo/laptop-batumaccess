"use client";

import { useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { ProductFilter } from "./ProductFilter";
import { ProductGrid } from "./ProductGrid";
import { SortBar } from "./SortBar";
import { SlidersHorizontal, X } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  children: Array<{ id: string; name: string; slug: string; children: Array<{ id: string; name: string; slug: string }> }>;
}

interface Brand {
  id: string;
  name: string;
  slug: string;
}

interface ProductsClientProps {
  categories: Category[];
  brands: Brand[];
}

async function fetchProducts(params: Record<string, string | number>) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== "") qs.set(k, String(v));
  });
  const res = await fetch(`/api/products?${qs}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export function ProductsClient({ categories, brands }: ProductsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1 });

  const buildQueryParams = useCallback(() => ({
    category: searchParams.get("category") || "",
    brand: searchParams.get("brand") || "",
    search: searchParams.get("search") || "",
    sort: searchParams.get("sort") || "newest",
    priceMin: searchParams.get("priceMin") || "",
    priceMax: searchParams.get("priceMax") || "",
    featured: searchParams.get("featured") || "",
    limit: 12,
  }), [searchParams]);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError } =
    useInfiniteQuery({
      queryKey: ["products", buildQueryParams()],
      queryFn: ({ pageParam = 1 }) =>
        fetchProducts({ ...buildQueryParams(), page: pageParam }),
      getNextPageParam: (lastPage) =>
        lastPage.pagination.hasMore
          ? lastPage.pagination.page + 1
          : undefined,
      initialPageParam: 1,
    });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const allProducts = data?.pages.flatMap((p) => p.products) ?? [];
  const total = data?.pages[0]?.pagination.total ?? 0;

  const activeFiltersCount = [
    searchParams.get("category"),
    searchParams.get("brand"),
    searchParams.get("priceMin"),
    searchParams.get("priceMax"),
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    const params = new URLSearchParams();
    const sort = searchParams.get("sort");
    const search = searchParams.get("search");
    if (sort) params.set("sort", sort);
    if (search) params.set("search", search);
    router.push(`/products?${params}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-20">
            <ProductFilter
              categories={categories}
              brands={brands}
              searchParams={searchParams}
            />
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {/* Sort bar */}
          <SortBar
            total={total}
            searchParams={searchParams}
            onFilterToggle={() => setFilterOpen(true)}
            activeFiltersCount={activeFiltersCount}
          />

          {/* Active filter chips */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {searchParams.get("category") && (
                <FilterChip
                  label={`Category: ${searchParams.get("category")}`}
                  onRemove={() => {
                    const p = new URLSearchParams(searchParams.toString());
                    p.delete("category");
                    router.push(`/products?${p}`);
                  }}
                />
              )}
              {searchParams.get("brand") && (
                <FilterChip
                  label={`Brand: ${searchParams.get("brand")}`}
                  onRemove={() => {
                    const p = new URLSearchParams(searchParams.toString());
                    p.delete("brand");
                    router.push(`/products?${p}`);
                  }}
                />
              )}
              {(searchParams.get("priceMin") || searchParams.get("priceMax")) && (
                <FilterChip
                  label={`Price: $${searchParams.get("priceMin") || "0"} – $${searchParams.get("priceMax") || "∞"}`}
                  onRemove={() => {
                    const p = new URLSearchParams(searchParams.toString());
                    p.delete("priceMin");
                    p.delete("priceMax");
                    router.push(`/products?${p}`);
                  }}
                />
              )}
              <button
                onClick={clearAllFilters}
                className="text-xs text-red-500 hover:text-red-600 underline"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Product grid */}
          <ProductGrid
            products={allProducts}
            isLoading={isLoading}
            isError={isError}
          />

          {/* Infinite scroll trigger */}
          <div ref={ref} className="mt-8 flex justify-center">
            {isFetchingNextPage && (
              <div className="text-sm text-gray-400">Loading more...</div>
            )}
            {!hasNextPage && allProducts.length > 0 && (
              <div className="text-sm text-gray-400">All {total} products loaded</div>
            )}
          </div>
        </main>
      </div>

      {/* Mobile filter drawer */}
      {filterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setFilterOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-semibold">Filters</span>
              <button onClick={() => setFilterOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4">
              <ProductFilter
                categories={categories}
                brands={brands}
                searchParams={searchParams}
                onFilterChange={() => setFilterOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs text-blue-700">
      {label}
      <button onClick={onRemove} className="hover:text-blue-900">
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}
