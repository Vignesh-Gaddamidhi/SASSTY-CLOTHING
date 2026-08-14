"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getI18nEngineStatus = getI18nEngineStatus;
const supportedLocalesList = [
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
async function getI18nEngineStatus() {
    return {
        defaultLocale: "en",
        supportedLocales: supportedLocalesList,
        activeDictionaryCount: supportedLocalesList.length,
        rtlSupported: true,
        auditedAt: new Date().toISOString(),
    };
}
