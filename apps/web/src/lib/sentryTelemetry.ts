export interface CapturedEvent {
  eventId: string;
  level: "error" | "warning" | "info";
  message: string;
  source: "CLIENT_BROWSER" | "SERVER_NODE" | "EDGE_ROUTER";
  breadcrumbs: string[];
  userContext?: { userId: string; tenantId: string; role: string };
  timestamp: string;
}

/**
 * Captures runtime exception events and dispatches structured telemetry to Sentry & Log Aggregators.
 */
export function captureExceptionEvent(
  error: Error | string,
  context: {
    source?: "CLIENT_BROWSER" | "SERVER_NODE" | "EDGE_ROUTER";
    tags?: Record<string, string>;
    extra?: Record<string, any>;
  } = {}
): CapturedEvent {
  const eventId = `sent-${Math.random().toString(36).substring(2, 10)}`;
  const message = typeof error === "string" ? error : error.message;

  const event: CapturedEvent = {
    eventId,
    level: "error",
    message,
    source: context.source || (typeof window !== "undefined" ? "CLIENT_BROWSER" : "SERVER_NODE"),
    breadcrumbs: [
      `[Route] ${typeof window !== "undefined" ? window.location.pathname : "/"}`,
      `[Error] ${message}`,
    ],
    userContext: {
      userId: "usr-superadmin",
      tenantId: "11111111-1111-1111-1111-111111111111",
      role: "Super Admin",
    },
    timestamp: new Date().toISOString(),
  };

  // Dispatch beacon to backend collector if browser
  if (typeof window !== "undefined" && navigator.sendBeacon) {
    navigator.sendBeacon("http://localhost:4001/api/devops/logs/ingest", JSON.stringify(event));
  }

  return event;
}
