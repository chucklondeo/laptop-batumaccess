"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronDown, Zap, Globe } from "lucide-react";
import { useInquiryStore } from "@/store/inquiryStore";
import { useTranslations, useLocale } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { locales, localeNames, type Locale } from "@/i18n/config";

export function Header() {
  const t = useTranslations("nav");
  const tLang = useTranslations("lang");
  const pathname = usePathname();
  const locale = useLocale();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const items = useInquiryStore((s) => s.items);
  const toggleOpen = useInquiryStore((s) => s.toggleOpen);

  const navItems = [
    { label: t("home"), href: "/" as const },
    {
      label: t("products"),
      href: "/products" as const,
      children: [
        { label: t("parkingBarriers"), href: "/products?category=parking-barrier" },
        { label: t("bollards"), href: "/products?category=bollards" },
        { label: t("accessControl"), href: "/products?category=access-control" },
        { label: t("parkingSystems"), href: "/products?category=parking-systems" },
      ],
    },
    { label: t("about"), href: "/about" as const },
    { label: t("contact"), href: "/contact" as const },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Detect home page by checking if locale-stripped path is "/"
  const pathWithoutLocale = pathname.replace(new RegExp(`^/${locale}`), "") || "/";
  const isHomePage = pathWithoutLocale === "/";

  const switchLocale = (next: Locale) => {
    router.replace(pathWithoutLocale || "/", { locale: next });
    setLangOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled || !isHomePage
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-800">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <div
                className={cn(
                  "font-bold text-sm leading-tight transition-colors",
                  scrolled || !isHomePage ? "text-gray-900" : "text-white"
                )}
              >
                BATUM TECHNOLOGY
              </div>
              <div
                className={cn(
                  "text-xs transition-colors",
                  scrolled || !isHomePage ? "text-blue-600" : "text-blue-300"
                )}
              >
                Smart Access · Smart Parking
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 px-4 py-2 rounded-md text-sm font-medium transition-colors",
                    scrolled || !isHomePage
                      ? "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-70" />}
                </Link>
                {item.children && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 pt-1 z-50">
                    <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-52 overflow-hidden">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href as "/"}
                          className="flex items-center px-4 py-2.5 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Language switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                onBlur={() => setTimeout(() => setLangOpen(false), 150)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  scrolled || !isHomePage
                    ? "text-gray-600 hover:bg-gray-100"
                    : "text-white/80 hover:bg-white/10"
                )}
              >
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline uppercase text-xs">{locale}</span>
                <ChevronDown className="h-3 w-3 opacity-60" />
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 pt-1 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 min-w-36 overflow-hidden">
                    {locales.map((l) => (
                      <button
                        key={l}
                        onClick={() => switchLocale(l)}
                        className={cn(
                          "w-full text-left flex items-center gap-2.5 px-4 py-2 text-sm transition-colors",
                          l === locale
                            ? "text-blue-600 bg-blue-50 font-medium"
                            : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                        )}
                      >
                        <span className="text-base">{localeFlag(l)}</span>
                        {localeNames[l]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Inquiry button */}
            <button
              onClick={toggleOpen}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all"
            >
              <span className="hidden sm:inline">{t("inquiry")}</span>
              {items.length > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-blue-600 text-xs font-bold">
                  {items.length}
                </span>
              )}
            </button>

            {/* Mobile menu */}
            <button
              className={cn(
                "lg:hidden p-2 rounded-md transition-colors",
                scrolled || !isHomePage
                  ? "text-gray-600 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              )}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="container mx-auto px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href as "/"}
                        className="block px-4 py-2 rounded-lg text-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {/* Language options in mobile */}
            <div className="pt-2 border-t border-gray-100 mt-2">
              <div className="grid grid-cols-5 gap-1 px-4">
                {locales.map((l) => (
                  <button
                    key={l}
                    onClick={() => { switchLocale(l); setMobileOpen(false); }}
                    className={cn(
                      "flex flex-col items-center gap-1 py-2 px-1 rounded-lg text-xs transition-colors",
                      l === locale ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-50"
                    )}
                  >
                    <span className="text-lg">{localeFlag(l)}</span>
                    <span className="uppercase font-medium">{l}</span>
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function localeFlag(locale: Locale): string {
  const flags: Record<Locale, string> = {
    en: "🇺🇸",
    zh: "🇨🇳",
    ar: "🇸🇦",
    es: "🇪🇸",
    ru: "🇷🇺",
  };
  return flags[locale];
}
