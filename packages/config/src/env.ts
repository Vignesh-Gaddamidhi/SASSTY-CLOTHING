import { z } from "zod";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), "../../.env") });
dotenv.config();

export const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z
    .string()
    .transform((val) => parseInt(val, 10))
    .default("5000"),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  JWT_SECRET: z.string().default("super_secret_sassty_jwt_key_2026"),
  CORS_ORIGIN: z.string().default("*"),
  GOOGLE_CLIENT_ID: z.string().default("mock_google_client_id.apps.googleusercontent.com"),
  GOOGLE_CLIENT_SECRET: z.string().default("mock_google_client_secret"),
  SMTP_HOST: z.string().default("smtp.ethereal.email"),
  SMTP_PORT: z
    .string()
    .transform((val) => parseInt(val, 10))
    .default("587"),
  SMTP_USER: z.string().default("mock_user"),
  SMTP_PASS: z.string().default("mock_pass"),
  EMAIL_FROM: z.string().default("SASSTY CLOTHING <noreply@sassty.com>"),
});

export function validateServerEnv() {
  const result = serverEnvSchema.safeParse(process.env);
  if (!result.success) {
    console.error(
      "? Invalid Server Environment Variables:",
      JSON.stringify(result.error.format(), null, 2)
    );
    process.exit(1);
  }
  return result.data;
}

export const clientEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  NEXT_PUBLIC_API_URL: z.string().url().default("http://localhost:5000"),
  NEXT_PUBLIC_GOOGLE_CLIENT_ID: z
    .string()
    .default("mock_google_client_id.apps.googleusercontent.com"),
});

export function validateClientEnv() {
  const result = clientEnvSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
    NEXT_PUBLIC_GOOGLE_CLIENT_ID: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
  });
  if (!result.success) {
    console.error(
      "? Invalid Client Environment Variables:",
      JSON.stringify(result.error.format(), null, 2)
    );
    process.exit(1);
  }
  return result.data;
}
