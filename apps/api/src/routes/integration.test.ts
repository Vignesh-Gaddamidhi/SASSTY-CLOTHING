import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../index";

describe("Express API Integration Test Suite (Supertest - Day 184)", () => {
  it("GET /health - should return 200 OK and health status", async () => {
    const response = await request(app).get("/health");
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("status");
  });

  it("GET /api/performance/vitals/summary - should return Core Web Vitals telemetry aggregation", async () => {
    const response = await request(app).get("/api/performance/vitals/summary");
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("overallScore");
  });

  it("POST /api/security/xss-sanitize - should sanitize XSS attack vectors in payload", async () => {
    const response = await request(app)
      .post("/api/security/xss-sanitize")
      .send({ rawInput: "<script>alert('xss')</script>Clean Text" });

    expect(response.status).toBe(200);
    expect(response.body.data.sanitizedOutput).not.toContain("<script>");
    expect(response.body.data.hasXssThreat).toBe(true);
  });

  it("POST /api/security/encrypt-field - should return AES-256-GCM cipher envelope", async () => {
    const response = await request(app)
      .post("/api/security/encrypt-field")
      .send({ plaintext: "4111111111114242", fieldType: "CARD" });

    expect(response.status).toBe(200);
    expect(response.body.data.envelope.envelopeString).toContain("enc:v1:");
    expect(response.body.data.maskedPreview).toContain("4242");
  });
});
