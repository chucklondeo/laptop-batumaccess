"use client";

import { useRouter } from "next/navigation";
import { ReadonlyURLSearchParams } from "next/navigation";
import { SlidersHorizontal, Search } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";

interface SortBarProps {
  total: number;
  searchParams: ReadonlyURLSearchParams;
  onFilterToggle: () => void;
  activeFiltersCount: number;
}

export function SortBar({ total, searchParams, onFilterToggle, activeFiltersCount }: SortBarProps) {
  const t = useTranslations("products");
  const router = useRouter();
  const currentSort = searchParams.get("sort") || "newest";
  const [searchValue, setSearchValue] = useState(searchParams.get("search") || "");

  const sortOptions = [
    { value: "newest", label: t("sortNewest") },
    { value: "popular", label: t("sortPopular") },
    { value: "price_asc", label: t("sortPriceAsc") },
    { value: "price_desc", label: t("sortPriceDesc") },
  ];

  const updateSort = (sort: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", sort);
    router.push(`?${params}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (searchValue) params.set("search", searchValue);
    else params.delete("search");
    params.delete("page");
    router.push(`?${params}`);
  };

  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">
      <form onSubmit={handleSearch} className="flex-1 min-w-48">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 bg-white"
          />
        </div>
      </form>

      <span className="text-sm text-gray-400 shrink-0">{total} products</span>

      <select
        value={currentSort}
        onChange={(e) => updateSort(e.target.value)}
        className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>

      <button
        onClick={onFilterToggle}
        className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white hover:bg-gray-50"
      >
        <SlidersHorizontal className="h-4 w-4" />
        {t("filters")}
        {activeFiltersCount > 0 && (
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white text-xs">
            {activeFiltersCount}
          </span>
        )}
      </button>
    </div>
  );
}
