"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Loader2, CheckCircle2 } from "lucide-react";
import { useInquiryStore, type InquiryItem } from "@/store/inquiryStore";
import { toast } from "@/hooks/use-toast";
import { useTranslations } from "next-intl";

const schema = z.object({
  company: z.string().min(1),
  contactName: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface InquiryModalProps {
  open: boolean;
  onClose: () => void;
  initialProduct?: Omit<InquiryItem, "quantity">;
}

export function InquiryModal({ open, onClose, initialProduct }: InquiryModalProps) {
  const t = useTranslations("inquiry");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { items, addItem, removeItem, updateQuantity, clearItems } = useInquiryStore();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const effectiveItems =
    items.length > 0
      ? items
      : initialProduct
      ? [{ ...initialProduct, quantity: 1 }]
      : [];

  const onSubmit = async (data: FormData) => {
    if (effectiveItems.length === 0) return;
    setLoading(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          items: effectiveItems.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            note: i.note,
          })),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmitted(true);
      clearItems();
      reset();
    } catch {
      toast({ title: t("failedToast"), description: "Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">
            {submitted ? t("success") : t("modalTitle")}
          </h2>
          <button onClick={handleClose} className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">{t("success")}</h3>
            <p className="text-gray-500 mb-6">{t("successMessage")}</p>
            <button onClick={handleClose} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700">
              {t("close")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
            {/* Product list */}
            {effectiveItems.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  {t("products")} ({effectiveItems.length})
                </h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {effectiveItems.map((item) => (
                    <div key={item.productId} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{item.productName}</p>
                        {item.model && <p className="text-xs text-gray-400">Model: {item.model}</p>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-gray-500">{t("qty")}:</span>
                        <input
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(e) => {
                            if (items.length > 0) updateQuantity(item.productId, parseInt(e.target.value) || 1);
                          }}
                          className="w-16 text-center text-sm border border-gray-200 rounded-md py-1"
                        />
                        {items.length > 0 && (
                          <button type="button" onClick={() => removeItem(item.productId)} className="p-1 text-gray-400 hover:text-red-500">
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t("company")} <span className="text-red-500">*</span>
                </label>
                <input {...register("company")} placeholder={t("companyPlaceholder")}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                {errors.company && <p className="text-red-500 text-xs mt-1">{t("company")} required</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t("contactName")} <span className="text-red-500">*</span>
                </label>
                <input {...register("contactName")} placeholder={t("contactPlaceholder")}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                {errors.contactName && <p className="text-red-500 text-xs mt-1">{t("contactName")} required</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t("phone")} <span className="text-red-500">*</span>
                </label>
                <input {...register("phone")} placeholder={t("phonePlaceholder")}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{t("phone")} required</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t("email")} <span className="text-red-500">*</span>
                </label>
                <input {...register("email")} type="email" placeholder={t("emailPlaceholder")}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{t("email")} invalid</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t("message")}</label>
              <textarea {...register("message")} rows={3} placeholder={t("messagePlaceholder")}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 resize-none" />
            </div>

            <button type="submit" disabled={loading || effectiveItems.length === 0}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold transition-colors">
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" />{t("submitting")}</> : t("submitBtn")}
            </button>
            <p className="text-center text-xs text-gray-400">{t("privacyNote")}</p>
          </form>
        )}
      </div>
    </div>
  );
}
