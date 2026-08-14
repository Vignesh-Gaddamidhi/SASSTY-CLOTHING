"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCsrfToken = generateCsrfToken;
exports.verifyCsrfToken = verifyCsrfToken;
exports.expressCsrfProtection = expressCsrfProtection;
const crypto_1 = __importDefault(require("crypto"));
const CSRF_SECRET = process.env.CSRF_SECRET || "sassty_csrf_secret_key_256_bit_secure";
const CSRF_COOKIE_NAME = "sassty_csrf_token";
const CSRF_HEADER_NAME = "x-csrf-token";
/**
 * Generates a signed Double-Submit CSRF Token pair.
 */
function generateCsrfToken() {
    const rawToken = crypto_1.default.randomBytes(32).toString("hex");
    const hmac = crypto_1.default.createHmac("sha256", CSRF_SECRET).update(rawToken).digest("hex");
    const signedCookieValue = `${rawToken}.${hmac}`;
    return {
        token: rawToken,
        cookieValue: signedCookieValue,
    };
}
/**
 * Verifies a signed CSRF token against its cookie signature.
 */
function verifyCsrfToken(rawToken, cookieValue) {
    if (!rawToken || !cookieValue)
        return false;
    const [cookieRawToken, cookieHmac] = cookieValue.split(".");
    if (!cookieRawToken || !cookieHmac)
        return false;
    if (rawToken !== cookieRawToken)
        return false;
    const expectedHmac = crypto_1.default.createHmac("sha256", CSRF_SECRET).update(rawToken).digest("hex");
    try {
        return crypto_1.default.timingSafeEqual(Buffer.from(cookieHmac), Buffer.from(expectedHmac));
    }
    catch (err) {
        return false;
    }
}
/**
 * Express Middleware that enforces CSRF token validation on state-mutating requests.
 */
function expressCsrfProtection(req, res, next) {
    const isMutation = ["POST", "PUT", "PATCH", "DELETE"].includes(req.method);
    // Bypass public test & webhook endpoints if needed
    if (!isMutation || req.path.includes("/xss-sanitize") || req.path.includes("/encrypt-field")) {
        return next();
    }
    const csrfHeader = (req.headers[CSRF_HEADER_NAME] || req.headers["x-csrf-token"]);
    const csrfCookie = req.cookies?.[CSRF_COOKIE_NAME] ||
        req.headers["cookie"]?.split(`${CSRF_COOKIE_NAME}=`)[1]?.split(";")[0];
    // If header or cookie is missing or verification fails
    if (!csrfHeader || !csrfCookie || !verifyCsrfToken(csrfHeader, csrfCookie)) {
        res.status(403).json({
            success: false,
            error: "CSRF token validation failed. Missing or invalid X-CSRF-Token header.",
            code: "CSRF_ERROR",
        });
        return;
    }
    next();
}
