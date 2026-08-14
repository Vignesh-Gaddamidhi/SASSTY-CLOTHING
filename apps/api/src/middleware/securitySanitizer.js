"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.helmetSecurityHeaders = void 0;
exports.sanitizeXssValue = sanitizeXssValue;
exports.expressXssSanitizer = expressXssSanitizer;
const isomorphic_dompurify_1 = __importDefault(require("isomorphic-dompurify"));
const helmet_1 = __importDefault(require("helmet"));
/**
 * Recursively sanitizes string inputs against XSS and injection vectors.
 */
function sanitizeXssValue(value) {
    if (typeof value === "string") {
        // 1. DOMPurify pass to strip script tags, onerror/onload, and dangerous HTML
        let cleaned = isomorphic_dompurify_1.default.sanitize(value, {
            ALLOWED_TAGS: [], // Strip all HTML tags by default for standard fields
            ALLOWED_ATTR: [],
        });
        // 2. Strip SQL / NoSQL Injection Operator Patterns
        cleaned = cleaned
            .replace(/(\$where|\$gt|\$ne|\$regex|\$or|\$and)/gi, "")
            .replace(/(--|;--|\/\*|\*\/)/g, "");
        return cleaned.trim();
    }
    if (Array.isArray(value)) {
        return value.map((item) => sanitizeXssValue(item));
    }
    if (typeof value === "object" && value !== null) {
        const sanitizedObj = {};
        for (const key of Object.keys(value)) {
            // Prevent MongoDB $ key injection
            const sanitizedKey = key.replace(/^\$/, "");
            sanitizedObj[sanitizedKey] = sanitizeXssValue(value[key]);
        }
        return sanitizedObj;
    }
    return value;
}
/**
 * Express middleware that automatically sanitizes incoming request payloads.
 */
function expressXssSanitizer(req, res, next) {
    if (req.body) {
        req.body = sanitizeXssValue(req.body);
    }
    if (req.query) {
        req.query = sanitizeXssValue(req.query);
    }
    if (req.params) {
        req.params = sanitizeXssValue(req.params);
    }
    next();
}
/**
 * Configures HTTP Content Security Policy (CSP) and security headers via Helmet.
 */
exports.helmetSecurityHeaders = (0, helmet_1.default)({
    contentSecurityPolicy: {
        useDefaults: true,
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://cdn.sassty.com"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://cdn.sassty.com"],
            connectSrc: ["'self'", "http://localhost:4001", "https://api.sassty.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            objectSrc: ["'none'"],
            upgradeInsecureRequests: [],
        },
    },
    crossOriginEmbedderPolicy: false,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
});
