import swaggerJSDoc from "swagger-jsdoc";

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "SASSTY Enterprise OS - Master API Documentation",
      version: "1.0.0",
      description:
        "Comprehensive API documentation covering Authentication, Health Checks, Protected RBAC Routes, Catalog, Inventory, Orders, Tracking, Loyalty Points, and Digital Store Credit Wallets.",
    },
    servers: [
      {
        url: "http://localhost:4000",
        description: "Local Express API Server (Port 4000)",
      },
      {
        url: "http://localhost:5000",
        description: "Local Development Server (Port 5000)",
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT token in the format: Bearer <TOKEN>",
        },
      },
    },
    tags: [
      {
        name: "System Health & Diagnostics",
        description: "Liveness, readiness, and diagnostic audit endpoints",
      },
      { name: "Verification & Auth", description: "OTP and email token verification endpoints" },
      {
        name: "Protected Test Routes",
        description: "Role-based access control (RBAC) test routes",
      },
      {
        name: "Orders & Fulfillment",
        description: "Order capture, state machine transitions, and invoice PDF",
      },
      { name: "Public Tracking", description: "Real-time order tracking portal" },
      {
        name: "Loyalty Points Engine",
        description: "Accrual, redemption, and transaction history",
      },
      {
        name: "Digital Store Credit Wallet",
        description: "Closed-loop store wallet deposits and checkout debits",
      },
    ],
  },
  apis: ["./apps/api/src/routes/*.ts", "./apps/api/src/server.ts"],
};

export const swaggerSpec = swaggerJSDoc(options);
