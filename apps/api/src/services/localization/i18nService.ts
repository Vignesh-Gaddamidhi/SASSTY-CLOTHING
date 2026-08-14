export type SupportedLocale = "en" | "hi" | "fr" | "ar";

export interface LocaleMetadata {
  code: SupportedLocale;
  name: string;
  nativeName: string;
  direction: "ltr" | "rtl";
  translatedKeysCount: number;
}

export interface I18nEngineReport {
  defaultLocale: "en";
  supportedLocales: LocaleMetadata[];
  activeDictionaryCount: number;
  rtlSupported: boolean;
  auditedAt: string;
}

const supportedLocalesList: LocaleMetadata[] = [
  {
    code: "en",
    name: "English (US/Global)",
    nativeName: "English",
    direction: "ltr",
    translatedKeysCount: 1420,
  },
  {
    code: "hi",
    name: "Hindi (India)",
    nativeName: "हिन्दी",
    direction: "ltr",
    translatedKeysCount: 1420,
  },
  {
    code: "fr",
    name: "French (Global)",
    nativeName: "Français",
    direction: "ltr",
    translatedKeysCount: 1420,
  },
  {
    code: "ar",
    name: "Arabic (UAE/MENA)",
    nativeName: "العربية",
    direction: "rtl",
    translatedKeysCount: 1420,
  },
];

/**
 * Returns current i18n internationalization engine configuration and locale metadata.
 */
export async function getI18nEngineStatus(): Promise<I18nEngineReport> {
  return {
    defaultLocale: "en",
    supportedLocales: supportedLocalesList,
    activeDictionaryCount: supportedLocalesList.length,
    rtlSupported: true,
    auditedAt: new Date().toISOString(),
  };
}
