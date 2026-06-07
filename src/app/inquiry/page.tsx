"use client";

import { useInquiryStore } from "@/store/inquiryStore";
import { InquiryModal } from "@/components/inquiry/InquiryModal";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react";

export default function InquiryPage() {
  const { items, removeItem, updateQuantity, clearItems } = useInquiryStore();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-10">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <ShoppingCart className="h-7 w-7 text-blue-600" />
            Inquiry List
          </h1>
          <p className="text-gray-500">Add products and submit a quote request</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-3xl">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingCart className="h-16 w-16 text-gray-200 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-600 mb-2">Your inquiry list is empty</h2>
            <p className="text-gray-400 mb-6">Browse our products and add items you'd like a quote for</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.productId} className="flex gap-4 items-center bg-white p-4 rounded-xl border border-gray-100">
                  {item.image && (
                    <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-gray-50 shrink-0">
                      <Image src={item.image} alt={item.productName} fill className="object-cover" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm">{item.productName}</p>
                    {item.model && <p className="text-xs text-gray-400">Model: {item.model}</p>}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600 transition-colors"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600 transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors ml-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={clearItems}
                className="px-5 py-3 border border-gray-200 rounded-xl text-sm text-gray-500 hover:border-red-200 hover:text-red-500 transition-colors"
              >
                Clear All
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm transition-colors"
              >
                Submit Inquiry ({items.length} items)
              </button>
            </div>
          </>
        )}
      </div>

      <InquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
