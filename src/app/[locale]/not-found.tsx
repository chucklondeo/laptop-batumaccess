import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  const t = useTranslations("common");

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
      <div className="text-center">
        <div className="text-8xl font-bold text-gray-100 mb-4">404</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t("notFound")}</h1>
        <p className="text-gray-500 mb-8">{t("notFoundDesc")}</p>
        <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          {t("backHome")}
        </Link>
      </div>
    </div>
  );
}
