import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { hasLocale, type Locale } from "@/content/locales";

/** The locale of the current route, for Server Components. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  // dynamicParams = false already rejects other locales; this narrows the type.
  if (!hasLocale(value)) notFound();
  return value;
}
