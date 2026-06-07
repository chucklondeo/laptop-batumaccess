import { ArrowRight, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function CtaSection() {
  const t = useTranslations("cta");

  return (
    <section className="py-20 bg-gradient-to-br from-blue-700 via-blue-800 to-brand-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10" style={{ backgroundSize: "40px 40px" }} />
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">{t("title")}</h2>
        <p className="text-blue-200 max-w-xl mx-auto mb-10 text-lg">{t("description")}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/inquiry"
            className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-blue-700 font-semibold hover:bg-blue-50 transition-colors text-sm"
          >
            {t("requestQuote")}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 border border-white/30 text-white font-semibold hover:bg-white/15 transition-colors text-sm"
          >
            <Mail className="h-4 w-4" />
            {t("contactSales")}
          </Link>
        </div>
        <p className="text-blue-300 text-sm mt-6">{t("note")}</p>
      </div>
    </section>
  );
}
