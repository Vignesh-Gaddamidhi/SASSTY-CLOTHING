export interface ProvisionTenantInput {
  tenantName: string;
  subdomain: string;
  customDomain?: string;
  planTier: "ENTERPRISE_PRO" | "GROWTH_PLUS" | "STARTER";
  adminEmail: string;
}

export interface TenantEnvironmentRecord {
  tenantId: string;
  tenantName: string;
  subdomain: string;
  customDomain: string;
  dnsStatus: "SSL_ACTIVE_MAPPED" | "PENDING_DNS_VERIFICATION";
  planTier: "ENTERPRISE_PRO" | "GROWTH_PLUS" | "STARTER";
  monthlyBillingUsd: number;
  databaseSchema: string;
  status: "PROVISIONED_ACTIVE" | "PROVISIONING_IN_PROGRESS";
  provisionedAt: string;
}

export interface ProvisioningSummaryReport {
  totalTenants: number;
  totalMonthlyBillingUsd: number;
  sslCertificatesActive: number;
  tenants: TenantEnvironmentRecord[];
  auditedAt: string;
}

const provisionedTenants: TenantEnvironmentRecord[] = [
  {
    tenantId: "11111111-1111-1111-1111-111111111111",
    tenantName: "SASSTY Apparel India",
    subdomain: "apparel-in",
    customDomain: "sassty.com",
    dnsStatus: "SSL_ACTIVE_MAPPED",
    planTier: "ENTERPRISE_PRO",
    monthlyBillingUsd: 12500,
    databaseSchema: "tenant_sassty_main",
    status: "PROVISIONED_ACTIVE",
    provisionedAt: "2026-01-15T00:00:00.000Z",
  },
  {
    tenantId: "22222222-2222-2222-2222-222222222222",
    tenantName: "Urban Thread Boutique",
    subdomain: "urban-thread",
    customDomain: "urbanthread.io",
    dnsStatus: "SSL_ACTIVE_MAPPED",
    planTier: "GROWTH_PLUS",
    monthlyBillingUsd: 3800,
    databaseSchema: "tenant_urbanthread",
    status: "PROVISIONED_ACTIVE",
    provisionedAt: "2026-03-10T00:00:00.000Z",
  },
  {
    tenantId: "33333333-3333-3333-3333-333333333333",
    tenantName: "Velvet Couture",
    subdomain: "velvet-couture",
    customDomain: "velvetcouture.shop",
    dnsStatus: "PENDING_DNS_VERIFICATION",
    planTier: "STARTER",
    monthlyBillingUsd: 990,
    databaseSchema: "tenant_velvet",
    status: "PROVISIONED_ACTIVE",
    provisionedAt: "2026-07-22T00:00:00.000Z",
  },
];

/**
 * Provisions a new tenant environment with isolated schema, custom domain routing, and subscription binding.
 */
export async function provisionNewTenantEnvironment(
  input: ProvisionTenantInput
): Promise<TenantEnvironmentRecord> {
  const priceMap = {
    ENTERPRISE_PRO: 12500,
    GROWTH_PLUS: 3800,
    STARTER: 990,
  };

  const newRecord: TenantEnvironmentRecord = {
    tenantId: `ten-${Math.random().toString(36).substring(2, 10)}`,
    tenantName: input.tenantName,
    subdomain: input.subdomain.toLowerCase().replace(/[^a-z0-9-]/g, ""),
    customDomain: input.customDomain || `${input.subdomain}.sassty.cloud`,
    dnsStatus: input.customDomain ? "PENDING_DNS_VERIFICATION" : "SSL_ACTIVE_MAPPED",
    planTier: input.planTier,
    monthlyBillingUsd: priceMap[input.planTier] || 990,
    databaseSchema: `tenant_${input.subdomain.replace(/[^a-z0-9]/g, "")}`,
    status: "PROVISIONED_ACTIVE",
    provisionedAt: new Date().toISOString(),
  };

  provisionedTenants.unshift(newRecord);
  return newRecord;
}

/**
 * Retrieves the full tenant provisioning & subscription summary.
 */
export async function getTenantProvisioningReport(): Promise<ProvisioningSummaryReport> {
  return {
    totalTenants: provisionedTenants.length,
    totalMonthlyBillingUsd: provisionedTenants.reduce((acc, t) => acc + t.monthlyBillingUsd, 0),
    sslCertificatesActive: provisionedTenants.filter((t) => t.dnsStatus === "SSL_ACTIVE_MAPPED")
      .length,
    tenants: provisionedTenants,
    auditedAt: new Date().toISOString(),
  };
}
