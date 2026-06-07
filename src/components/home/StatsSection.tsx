import { useTranslations } from "next-intl";

export function StatsSection() {
  const t = useTranslations("stats");

  const stats = [
    { value: "50+", label: t("countries") },
    { value: "10,000+", label: t("projects") },
    { value: "99.8%", label: t("satisfaction") },
    { value: "15+", label: t("experience") },
  ];

  return (
    <section className="py-12 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-1">{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
