import { Metadata } from "next";
import { Shield, Globe, Award, Users, Factory, TrendingUp } from "lucide-react";
import { CtaSection } from "@/components/home/CtaSection";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: `${t("badge")} — Batum Technology` };
}

const certifications = [
  "ISO 9001:2015 Quality Management",
  "CE Marking (European Conformity)",
  "FCC Certification (USA)",
  "RoHS Compliance",
  "PAS 68 Anti-Ram Certification",
  "IP67 Weatherproof Rating",
];

const milestoneKeys = [
  { year: "2008", key: "2008" },
  { year: "2012", key: "2012" },
  { year: "2016", key: "2016" },
  { year: "2019", key: "2019" },
  { year: "2022", key: "2022" },
  { year: "2024", key: "2024" },
];

const milestoneEvents: Record<string, string> = {
  "2008": "Founded in Guangdong, China with focus on parking barrier technology",
  "2012": "Expanded product line to include LPR cameras and parking management systems",
  "2016": "Achieved ISO 9001:2015 certification and CE marking for European markets",
  "2019": "Launched AI-powered license plate recognition platform with 99.8% accuracy",
  "2022": "Surpassed 10,000 project milestone with clients in 50+ countries",
  "2024": "Introduced next-generation IoT-integrated smart parking ecosystem",
};

export default function AboutPage() {
  const t = useTranslations("about");

  const stats = [
    { icon: Globe, value: "50+", label: t("countries") },
    { icon: Factory, value: "10,000+", label: t("projects") },
    { icon: Users, value: "200+", label: t("team") },
    { icon: TrendingUp, value: "15+", label: t("experience") },
  ];

  return (
    <div className="min-h-screen bg-white pt-16">
      <section className="bg-hero-gradient relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" style={{ backgroundSize: "40px 40px" }} />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-6">
            <Users className="h-4 w-4" />
            {t("badge")}
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {t("title")}
            <span className="block text-blue-300">{t("titleYear")}</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">{t("description")}</p>
        </div>
      </section>

      <section className="py-14 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-xl bg-blue-50 border border-blue-100 mb-3">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
                <div className="text-sm text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{t("storyTitle")}</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>{t("story1")}</p>
              <p>{t("story2")}</p>
              <p>{t("story3")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">{t("journeyTitle")}</h2>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-blue-100" />
              <div className="space-y-8">
                {milestoneKeys.map(({ year }) => (
                  <div key={year} className="flex gap-6 items-start">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-sm shrink-0">
                      {year}
                    </div>
                    <div className="pt-4">
                      <p className="text-gray-700">{milestoneEvents[year]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-blue-600 text-sm font-medium mb-3">
              <Award className="h-4 w-4" />
              {t("certLabel")}
            </div>
            <h2 className="text-3xl font-bold text-gray-900">{t("certTitle")}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {certifications.map((cert) => (
              <div key={cert} className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all">
                <Shield className="h-8 w-8 text-blue-600 mb-2" />
                <span className="text-xs text-gray-600 font-medium leading-tight">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
