import Image from "next/image";
import { Star, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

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

export function FeaturedProducts({ products }: { products: Product[] }) {
  const t = useTranslations("featured");
  const tp = useTranslations("products");

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-blue-600 text-sm font-medium mb-3">
              <Star className="h-4 w-4 fill-blue-600" />
              {t("sectionLabel")}
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">{t("title")}</h2>
          </div>
          <Link
            href="/products?featured=true"
            className="hidden sm:flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            {t("viewAll")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} tp={tp} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  tp,
}: {
  product: Product;
  tp: ReturnType<typeof useTranslations>;
}) {
  const displayPrice = product.priceMin || product.price;

  return (
    <Link
      href={`/products/${product.slug}` as "/"}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-200 text-6xl">📦</div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          {product.isNew && <Badge className="text-xs bg-blue-600 hover:bg-blue-600">NEW</Badge>}
          {product.isFeatured && <Badge variant="secondary" className="text-xs">Featured</Badge>}
        </div>
      </div>
      <div className="p-5">
        <div className="text-xs text-blue-600 font-medium mb-1">
          {product.category.name}
          {product.brand && ` · ${product.brand.name}`}
        </div>
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        {product.model && (
          <p className="text-xs text-gray-400 mb-3">{tp("model")}: {product.model}</p>
        )}
        <div className="flex items-center justify-between">
          {displayPrice ? (
            <div>
              <span className="text-xs text-gray-400">{tp("from")} </span>
              <span className="font-bold text-gray-900">{formatPrice(displayPrice, product.currency)}</span>
            </div>
          ) : (
            <span className="text-sm text-gray-400">{tp("priceOnRequest")}</span>
          )}
          <span className="text-xs text-blue-600 font-medium group-hover:underline">{tp("details")}</span>
        </div>
      </div>
    </Link>
  );
}
