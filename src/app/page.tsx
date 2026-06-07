// Root redirect is handled by next-intl middleware (localePrefix: "as-needed")
// English routes are at /, other locales at /zh, /ar, /es, /ru
export { default } from "@/app/[locale]/page";
