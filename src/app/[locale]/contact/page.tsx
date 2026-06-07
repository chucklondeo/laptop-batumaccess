"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useTranslations } from "next-intl";

const schema = z.object({
  name: z.string().min(1),
  company: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(1),
  message: z.string().min(10),
});

type FormData = z.infer<typeof schema>;

export default function ContactPage() {
  const t = useTranslations("contact");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (_data: FormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    reset();
    setLoading(false);
  };

  const contactInfo = [
    { icon: MapPin, title: t("address"), lines: t.raw("addressLines") as string[] },
    { icon: Phone, title: t("phone"), lines: t.raw("phoneLines") as string[] },
    { icon: Mail, title: t("email"), lines: t.raw("emailLines") as string[] },
    { icon: Clock, title: t("hours"), lines: t.raw("hoursLines") as string[] },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-10">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{t("title")}</h1>
          <p className="text-gray-500">{t("description")}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="space-y-6">
            {contactInfo.map(({ icon: Icon, title, lines }) => (
              <div key={title} className="flex gap-4 p-5 bg-white rounded-xl border border-gray-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 shrink-0">
                  <Icon className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{title}</p>
                  {lines.map((line, i) => <p key={i} className="text-sm text-gray-700">{line}</p>)}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{t("successTitle")}</h3>
                  <p className="text-gray-500 mb-6">{t("successMessage")}</p>
                  <button onClick={() => setSubmitted(false)} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700">
                    {t("sendAnother")}
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">{t("formTitle")}</h2>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t("name")} <span className="text-red-500">*</span></label>
                        <input {...register("name")} placeholder={t("namePlaceholder")}
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                        {errors.name && <p className="text-red-500 text-xs mt-1">Required</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t("company")}</label>
                        <input {...register("company")} placeholder={t("companyPlaceholder")}
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t("emailLabel")} <span className="text-red-500">*</span></label>
                        <input {...register("email")} type="email" placeholder="you@company.com"
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                        {errors.email && <p className="text-red-500 text-xs mt-1">Invalid email</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t("phone")}</label>
                        <input {...register("phone")} placeholder="+1 234 567 8900"
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t("subject")} <span className="text-red-500">*</span></label>
                      <input {...register("subject")} placeholder={t("subjectPlaceholder")}
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                      {errors.subject && <p className="text-red-500 text-xs mt-1">Required</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t("messageLabel")} <span className="text-red-500">*</span></label>
                      <textarea {...register("message")} rows={5} placeholder={t("messagePlaceholder")}
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 resize-none" />
                      {errors.message && <p className="text-red-500 text-xs mt-1">Required (min 10 chars)</p>}
                    </div>
                    <button type="submit" disabled={loading}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold transition-colors">
                      {loading ? <><Loader2 className="h-4 w-4 animate-spin" />{t("sending")}</> : t("send")}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
