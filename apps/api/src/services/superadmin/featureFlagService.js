"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateFeatureFlagState = updateFeatureFlagState;
exports.getFeatureFlagsReport = getFeatureFlagsReport;
const flagsStore = [
    {
        flagKey: "feature.ai_suite",
        moduleName: "AI Suite (Vision Tagger, Dynamic Pricing)",
        category: "AI",
        globalEnabled: true,
        tierEntitlements: {
            STARTER: false,
            GROWTH_PLUS: true,
            ENTERPRISE_PRO: true,
        },
        tenantOverridesCount: 2,
    },
    {
        flagKey: "feature.pos_terminal",
        moduleName: "POS & Draft Orders Terminal",
        category: "COMMERCE",
        globalEnabled: true,
        tierEntitlements: {
            STARTER: false,
            GROWTH_PLUS: true,
            ENTERPRISE_PRO: true,
        },
        tenantOverridesCount: 0,
    },
    {
        flagKey: "feature.hr_workforce",
        moduleName: "HR & Workforce Management",
        category: "OPERATIONS",
        globalEnabled: true,
        tierEntitlements: {
            STARTER: false,
            GROWTH_PLUS: false,
            ENTERPRISE_PRO: true,
        },
        tenantOverridesCount: 1,
    },
    {
        flagKey: "feature.vector_search",
        moduleName: "Vector Search Engine",
        category: "AI",
        globalEnabled: true,
        tierEntitlements: {
            STARTER: false,
            GROWTH_PLUS: false,
            ENTERPRISE_PRO: true,
        },
        tenantOverridesCount: 0,
    },
    {
        flagKey: "feature.custom_bi_reports",
        moduleName: "Custom BI Reports & Executive Dashboard",
        category: "ANALYTICS",
        globalEnabled: true,
        tierEntitlements: {
            STARTER: true,
            GROWTH_PLUS: true,
            ENTERPRISE_PRO: true,
        },
        tenantOverridesCount: 0,
    },
];
/**
 * Toggles a global feature flag or tier entitlement rule.
 */
async function updateFeatureFlagState(flagKey, updates) {
    const flag = flagsStore.find((f) => f.flagKey === flagKey);
    if (!flag)
        throw new Error(`Feature flag '${flagKey}' not found.`);
    if (typeof updates.globalEnabled === "boolean") {
        flag.globalEnabled = updates.globalEnabled;
    }
    if (updates.tierEntitlements) {
        flag.tierEntitlements = {
            ...flag.tierEntitlements,
            ...updates.tierEntitlements,
        };
    }
    return flag;
}
/**
 * Returns feature flag status and tier entitlement metrics.
 */
async function getFeatureFlagsReport() {
    return {
        totalFlags: flagsStore.length,
        activeFlagsCount: flagsStore.filter((f) => f.globalEnabled).length,
        entitlementTiersCount: 3,
        flags: flagsStore,
        auditedAt: new Date().toISOString(),
    };
}
