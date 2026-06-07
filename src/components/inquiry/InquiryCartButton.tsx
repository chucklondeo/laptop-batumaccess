"use client";

import { useInquiryStore } from "@/store/inquiryStore";
import { InquiryModal } from "./InquiryModal";
import { ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";

export function InquiryCartButton() {
  const t = useTranslations("inquiry");
  const items = useInquiryStore((s) => s.items);
  const isOpen = useInquiryStore((s) => s.isOpen);
  const setOpen = useInquiryStore((s) => s.setOpen);

  if (items.length === 0) return null;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 pl-4 pr-5 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl shadow-blue-500/40 transition-all hover:scale-105 active:scale-95"
      >
        <div className="relative">
          <ShoppingCart className="h-5 w-5" />
          <span className="absolute -top-2.5 -right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-blue-600 text-xs font-bold border-2 border-blue-600">
            {items.length}
          </span>
        </div>
        <span className="text-sm font-semibold">{t("viewInquiry")}</span>
      </button>
      <InquiryModal open={isOpen} onClose={() => setOpen(false)} />
    </>
  );
}
