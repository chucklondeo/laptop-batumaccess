"use client";

import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { useInquiryStore } from "@/store/inquiryStore";
import { formatPrice } from "@/lib/utils";
import { ShoppingCart, Check } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useTranslations, useLocale } from "next-intl";

interface Product {
  id: string;
  name: string;
  slug: string;
  model: string | null;
  images: string[];
  price: number | null;
  priceMin: number | null;
  currency: string;
  isNew: boolean;
  isFeatured: boolean;
  category: { name: string; slug: string };
  brand: { name: string } | null;
}

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  isError: boolean;
}

export function ProductGrid({ products, isLoading, isError }: ProductGridProps) {
  const t = useTranslations("products");

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
            <div className="aspect-[4/3] bg-gray-100" />
            <div className="p-5 space-y-3">
              <div className="h-3 bg-gray-100 rounded w-1/3" />
              <div className="h-4 bg-gray-100 rounded w-4/5" />
              <div className="h-3 bg-gray-100 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return <div className="text-center py-20 text-gray-400">{t("loadingMore")}</div>;
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <div className="text-5xl mb-4">🔍</div>
        <p className="font-medium text-gray-600">{t("noProducts")}</p>
        <p className="text-sm mt-1">{t("noProductsHint")}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const t = useTranslations("products");
  const locale = useLocale();
  const addItem = useInquiryStore((s) => s.addItem);
  const hasItem = useInquiryStore((s) => s.hasItem);
  const alreadyAdded = hasItem(product.id);
  const displayPrice = product.priceMin || product.price;

  const handleAddToInquiry = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!alreadyAdded) {
      addItem({
        productId: product.id,
        productName: product.name,
        model: product.model,
        image: product.images[0],
      });
      toast({ title: t("addedToast" as never) || "Added to inquiry", description: product.name });
    }
  };

  // Build locale-prefixed href
  const prefix = locale === "en" ? "" : `/${locale}`;
  const productHref = `${prefix}/products/${product.slug}`;

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-100/80 transition-all duration-300 hover:-translate-y-1">
      <Link href={productHref}>
        <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-gray-200 text-6xl">📦</div>
          )}
          <div className="absolute top-3 left-3 flex gap-2">
            {product.isNew && <Badge className="text-xs bg-blue-600 hover:bg-blue-600">NEW</Badge>}
            {product.isFeatured && <Badge variant="secondary" className="text-xs">Featured</Badge>}
          </div>
        </div>
      </Link>

      <div className="p-5">
        <div className="text-xs text-blue-600 font-medium mb-1.5">
          {product.category.name}{product.brand && ` · ${product.brand.name}`}
        </div>
        <Link href={productHref}>
          <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        {product.model && (
          <p className="text-xs text-gray-400 mb-4">{t("model")}: {product.model}</p>
        )}
        <div className="flex items-center justify-between">
          <div>
            {displayPrice ? (
              <>
                <span className="text-xs text-gray-400">{t("from")} </span>
                <span className="font-bold text-gray-900 text-sm">{formatPrice(displayPrice, product.currency)}</span>
              </>
            ) : (
              <span className="text-sm text-gray-400">{t("priceOnRequest")}</span>
            )}
          </div>
          <button
            onClick={handleAddToInquiry}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              alreadyAdded
                ? "bg-green-50 text-green-600 border border-green-200"
                : "bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-600 hover:text-white hover:border-blue-600"
            }`}
          >
            {alreadyAdded ? (
              <><Check className="h-3.5 w-3.5" /> {t("added")}</>
            ) : (
              <><ShoppingCart className="h-3.5 w-3.5" /> {t("inquire")}</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
