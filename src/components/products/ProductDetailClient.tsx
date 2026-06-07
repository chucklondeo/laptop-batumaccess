"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ShoppingCart, Check, Play, ZoomIn } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useInquiryStore } from "@/store/inquiryStore";
import { toast } from "@/hooks/use-toast";
import { formatPrice } from "@/lib/utils";
import { InquiryModal } from "@/components/inquiry/InquiryModal";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";

interface Spec {
  id: string;
  key: string;
  keyZh: string | null;
  value: string;
  unit: string | null;
  group: string;
  sortOrder: number;
}

interface ProductDetailClientProps {
  product: {
    id: string;
    name: string;
    nameZh: string | null;
    slug: string;
    model: string | null;
    description: string | null;
    descriptionZh: string | null;
    features: string[];
    images: string[];
    videoUrl: string | null;
    price: number | null;
    priceMin: number | null;
    priceMax: number | null;
    currency: string;
    unit: string;
    moq: number;
    isNew: boolean;
    isFeatured: boolean;
    specs: Spec[];
    category: {
      name: string;
      slug: string;
      parent: { name: string; slug: string; parent: { name: string; slug: string } | null } | null;
    };
    brand: { name: string; slug: string } | null;
  };
  related: Array<{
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
  }>;
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "specs" | "video">("description");

  const addItem = useInquiryStore((s) => s.addItem);
  const hasItem = useInquiryStore((s) => s.hasItem);
  const alreadyAdded = hasItem(product.id);

  const handleAddToInquiry = () => {
    if (!alreadyAdded) {
      addItem({
        productId: product.id,
        productName: product.name,
        model: product.model,
        image: product.images[0],
      });
      toast({ title: "Added to inquiry list", description: product.name });
    }
  };

  // Group specs by group
  const specGroups = product.specs.reduce<Record<string, Spec[]>>((acc, spec) => {
    if (!acc[spec.group]) acc[spec.group] = [];
    acc[spec.group].push(spec);
    return acc;
  }, {});

  // Breadcrumbs
  const breadcrumbs = [];
  if (product.category.parent?.parent) {
    breadcrumbs.push({ name: product.category.parent.parent.name, slug: product.category.parent.parent.slug });
  }
  if (product.category.parent) {
    breadcrumbs.push({ name: product.category.parent.name, slug: product.category.parent.slug });
  }
  breadcrumbs.push({ name: product.category.name, slug: product.category.slug });

  const getYoutubeEmbedUrl = (url: string) => {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([^&?]+)/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : url;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-400 mb-6">
          <Link href="/" className="hover:text-gray-600 transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/products" className="hover:text-gray-600 transition-colors">Products</Link>
          {breadcrumbs.map((b, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" />
              <Link
                href={`/products?category=${b.slug}`}
                className="hover:text-gray-600 transition-colors"
              >
                {b.name}
              </Link>
            </span>
          ))}
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gray-600 font-medium truncate max-w-xs">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
          {/* Image Gallery */}
          <div>
            <div className="relative aspect-[4/3] bg-white rounded-2xl border border-gray-100 overflow-hidden group">
              {product.images[activeImage] ? (
                <Image
                  src={product.images[activeImage]}
                  alt={product.name}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gray-200 text-8xl">
                  📦
                </div>
              )}
              {product.images.length > 1 && (
                <button
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-3 right-3 p-2 bg-white/80 hover:bg-white rounded-lg shadow-sm backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
                >
                  <ZoomIn className="h-4 w-4 text-gray-600" />
                </button>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3 mt-3 overflow-x-auto pb-1 scrollbar-hide">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative h-16 w-16 shrink-0 rounded-lg border-2 overflow-hidden transition-all ${
                      activeImage === i
                        ? "border-blue-600 shadow-md"
                        : "border-gray-100 hover:border-gray-300"
                    }`}
                  >
                    <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                  </button>
                ))}
                {product.videoUrl && (
                  <button
                    onClick={() => setActiveTab("video")}
                    className="relative h-16 w-16 shrink-0 rounded-lg border-2 border-gray-100 hover:border-blue-300 bg-gray-50 flex items-center justify-center"
                  >
                    <Play className="h-6 w-6 text-blue-600" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {product.isNew && <Badge className="bg-blue-600 hover:bg-blue-600">NEW</Badge>}
              {product.isFeatured && <Badge variant="secondary">Featured</Badge>}
              {product.brand && (
                <Badge variant="outline">{product.brand.name}</Badge>
              )}
            </div>

            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
              {product.name}
            </h1>
            {product.nameZh && (
              <p className="text-base text-gray-400 mb-4">{product.nameZh}</p>
            )}
            {product.model && (
              <p className="text-sm text-gray-500 mb-4 font-mono bg-gray-50 inline-block px-3 py-1 rounded-md border border-gray-100">
                Model: {product.model}
              </p>
            )}

            {/* Price */}
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 mb-6">
              {product.priceMin && product.priceMax ? (
                <div>
                  <span className="text-2xl font-bold text-blue-700">
                    {formatPrice(product.priceMin, product.currency)}
                  </span>
                  <span className="text-gray-400 mx-2">–</span>
                  <span className="text-2xl font-bold text-blue-700">
                    {formatPrice(product.priceMax, product.currency)}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">
                    Price varies by configuration. Contact us for exact quote.
                  </p>
                </div>
              ) : product.price ? (
                <div>
                  <span className="text-2xl font-bold text-blue-700">
                    {formatPrice(product.price, product.currency)}
                  </span>
                  <span className="text-gray-400 text-sm ml-2">/ {product.unit}</span>
                </div>
              ) : (
                <p className="text-gray-600 font-medium">
                  Contact us for pricing — customized solutions available
                </p>
              )}
              {product.moq > 1 && (
                <p className="text-xs text-gray-500 mt-1">MOQ: {product.moq} {product.unit}s</p>
              )}
            </div>

            {/* Features quick list */}
            {product.features.length > 0 && (
              <ul className="space-y-2 mb-6">
                {product.features.slice(0, 5).map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xs shrink-0 mt-0.5">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            )}

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToInquiry}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                  alreadyAdded
                    ? "bg-green-600 text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg hover:shadow-blue-500/25"
                }`}
              >
                {alreadyAdded ? (
                  <>
                    <Check className="h-4 w-4" /> Added to Inquiry
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" /> Add to Inquiry
                  </>
                )}
              </button>
              <button
                onClick={() => setInquiryOpen(true)}
                className="flex-1 px-6 py-3 rounded-xl border border-blue-200 text-blue-600 font-semibold text-sm hover:bg-blue-50 transition-colors"
              >
                Request Quote Now
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-10">
          <div className="flex border-b border-gray-100">
            {[
              { id: "description", label: "Description" },
              { id: "specs", label: "Specifications" },
              ...(product.videoUrl ? [{ id: "video", label: "Video" }] : []),
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === "description" && (
              <div>
                {product.description && (
                  <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
                )}
                {product.features.length > 0 && (
                  <>
                    <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {product.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xs shrink-0 mt-0.5">
                            ✓
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}

            {activeTab === "specs" && (
              <div className="space-y-6">
                {Object.entries(specGroups).map(([group, specs]) => (
                  <div key={group}>
                    <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider text-gray-400">
                      {group}
                    </h3>
                    <table className="w-full border-collapse">
                      <tbody>
                        {specs.map((spec) => (
                          <tr key={spec.id} className="border-b border-gray-50 last:border-0">
                            <td className="py-2.5 pr-4 text-sm text-gray-500 w-2/5">
                              {spec.key}
                              {spec.keyZh && (
                                <span className="block text-xs text-gray-400">{spec.keyZh}</span>
                              )}
                            </td>
                            <td className="py-2.5 text-sm text-gray-900 font-medium">
                              {spec.value}
                              {spec.unit && <span className="text-gray-400 ml-1">{spec.unit}</span>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
                {product.specs.length === 0 && (
                  <p className="text-gray-400 text-sm">No specifications listed. Contact us for detailed technical data.</p>
                )}
              </div>
            )}

            {activeTab === "video" && product.videoUrl && (
              <div className="aspect-video rounded-xl overflow-hidden bg-gray-900">
                <iframe
                  src={getYoutubeEmbedUrl(product.videoUrl)}
                  title={`${product.name} video`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Related Products</h2>
            <FeaturedProducts products={related} />
          </div>
        )}
      </div>

      {/* Inquiry Modal */}
      <InquiryModal
        open={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        initialProduct={{
          productId: product.id,
          productName: product.name,
          model: product.model,
          image: product.images[0],
        }}
      />

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative max-w-4xl w-full aspect-[4/3]">
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {product.images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setActiveImage(i); }}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  activeImage === i ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
