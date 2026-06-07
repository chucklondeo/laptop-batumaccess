import { Shield, Wrench, Globe, Headphones, Award, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";

export function WhyChooseUs() {
  const t = useTranslations("whyUs");

  const features = [
    { icon: Shield, title: t("feature1Title"), desc: t("feature1Desc") },
    { icon: Wrench, title: t("feature2Title"), desc: t("feature2Desc") },
    { icon: Globe, title: t("feature3Title"), desc: t("feature3Desc") },
    { icon: Headphones, title: t("feature4Title"), desc: t("feature4Desc") },
    { icon: Award, title: t("feature5Title"), desc: t("feature5Desc") },
    { icon: TrendingUp, title: t("feature6Title"), desc: t("feature6Desc") },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-blue-600 text-sm font-medium mb-3">
            <Award className="h-4 w-4" />
            {t("sectionLabel")}
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{t("title")}</h2>
          <p className="text-gray-500 max-w-xl mx-auto">{t("description")}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 border border-blue-100 shrink-0">
                <Icon className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1.5">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
