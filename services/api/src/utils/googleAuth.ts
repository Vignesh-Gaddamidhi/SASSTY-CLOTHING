import { OAuth2Client } from "google-auth-library";

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const client = new OAuth2Client(googleClientId);

export interface GoogleUserPayload {
  sub: string; // Google User ID
  email: string;
  name: string;
  picture?: string;
  email_verified: boolean;
}

/**
 * Verify Google OAuth ID Token
 */
export async function verifyGoogleToken(idToken: string): Promise<GoogleUserPayload> {
  const ticket = await client.verifyIdToken({
    idToken,
    audience: googleClientId,
  });

  const payload = ticket.getPayload();
  if (!payload || !payload.email) {
    throw new Error("Invalid or unverified Google token payload.");
  }

  return {
    sub: payload.sub,
    email: payload.email,
    name: payload.name || "Google User",
    picture: payload.picture,
    email_verified: payload.email_verified || false,
  };
}
