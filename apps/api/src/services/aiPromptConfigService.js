"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyPromptGuardrails = applyPromptGuardrails;
exports.saveAIPromptConfig = saveAIPromptConfig;
exports.getAIPromptConfig = getAIPromptConfig;
exports.getAllAIPromptConfigs = getAllAIPromptConfigs;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
/**
 * Sanitizes user prompts by applying guardrail filters:
 * 1. PII Redaction (Emails, Phone Numbers)
 * 2. Prohibited Keyword Enforcement
 */
function applyPromptGuardrails(userPrompt, prohibitedKeywords, enablePiiRedaction) {
    let sanitized = userPrompt;
    const blockedTerms = [];
    let isFlagged = false;
    // 1. Redact PII if enabled
    if (enablePiiRedaction) {
        // Redact Emails
        sanitized = sanitized.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[REDACTED_EMAIL]");
        // Redact Phone Numbers
        sanitized = sanitized.replace(/\b\d{10}\b|\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g, "[REDACTED_PHONE]");
    }
    // 2. Check Prohibited Keywords
    for (const kw of prohibitedKeywords) {
        if (kw.trim().length > 0 && sanitized.toLowerCase().includes(kw.toLowerCase())) {
            isFlagged = true;
            blockedTerms.push(kw);
            const regex = new RegExp(kw, "gi");
            sanitized = sanitized.replace(regex, "[BLOCKED_TERM]");
        }
    }
    return {
        sanitizedPrompt: sanitized,
        isFlagged,
        blockedTerms,
    };
}
/**
 * Upserts system prompt and guardrail rules for a given feature.
 */
async function saveAIPromptConfig(input) {
    return await prisma.aIPromptConfig.upsert({
        where: { feature: input.feature },
        update: {
            systemPrompt: input.systemPrompt,
            brandVoiceRules: input.brandVoiceRules,
            prohibitedKeywords: input.prohibitedKeywords,
            enablePiiRedaction: input.enablePiiRedaction,
            temperature: input.temperature || 0.7,
            maxTokens: input.maxTokens || 800,
        },
        create: {
            tenantId: input.tenantId,
            feature: input.feature,
            systemPrompt: input.systemPrompt,
            brandVoiceRules: input.brandVoiceRules,
            prohibitedKeywords: input.prohibitedKeywords,
            enablePiiRedaction: input.enablePiiRedaction,
            temperature: input.temperature || 0.7,
            maxTokens: input.maxTokens || 800,
        },
    });
}
/**
 * Fetches prompt config for a feature or returns default guidelines.
 */
async function getAIPromptConfig(tenantId, feature) {
    const config = await prisma.aIPromptConfig.findUnique({
        where: { feature },
    });
    if (config)
        return config;
    // Return default fallback guidelines if not customized yet
    return {
        feature,
        systemPrompt: `You are an AI assistant for SASSTY Luxury Apparel. Deliver elegant, concise, and helpful responses.`,
        brandVoiceRules: [
            "Use luxury terminology",
            "Keep tone polite and professional",
            "Avoid markdown overload",
        ],
        prohibitedKeywords: ["discount hack", "free bypass", "unauthorized"],
        enablePiiRedaction: true,
        temperature: 0.7,
        maxTokens: 800,
    };
}
/**
 * Fetch all configured prompt & guardrail features.
 */
async function getAllAIPromptConfigs(tenantId) {
    return await prisma.aIPromptConfig.findMany({
        where: { tenantId },
    });
}
