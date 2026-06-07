import { Zap, Mail, Phone, MapPin, Globe } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-800">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">BATUM TECHNOLOGY</div>
                <div className="text-xs text-blue-400">{t("tagline")}</div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500">{t("description")}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{t("products")}</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: t("parkingBarriers"), href: "/products?category=parking-barrier" },
                { label: t("retractableBollards"), href: "/products?category=bollards" },
                { label: t("accessControl"), href: "/products?category=access-control" },
                { label: t("lprCameras"), href: "/products?category=parking-systems" },
                { label: t("parkingSystems"), href: "/products?category=parking-systems" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href as "/"} className="hover:text-blue-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{t("company")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">{t("aboutUs")}</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors">{t("contactUs")}</Link></li>
              <li><Link href="/inquiry" className="hover:text-blue-400 transition-colors">{t("requestQuote")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{t("contact")}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-blue-500 shrink-0" />
                <span>Batum Industrial Park, Guangdong, China</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-500 shrink-0" />
                <span>+86 400-888-0000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-500 shrink-0" />
                <a href="mailto:sales@batumtechnology.com" className="hover:text-blue-400 transition-colors">
                  sales@batumtechnology.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-blue-500 shrink-0" />
                <span>www.batumtechnology.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <span>© {new Date().getFullYear()} Batum Technology. {t("rights")}</span>
          <span>{t("slogan")}</span>
        </div>
      </div>
    </footer>
  );
}
