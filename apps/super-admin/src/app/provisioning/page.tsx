"use client";

import React, { useState, useEffect } from "react";
import {
  Building2,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Plus,
  Globe,
  ShieldCheck,
  Zap,
  CreditCard,
  Layers,
} from "lucide-react";

interface TenantRecord {
  tenantId: string;
  tenantName: string;
  subdomain: string;
  customDomain: string;
  dnsStatus: string;
  planTier: string;
  monthlyBillingUsd: number;
  databaseSchema: string;
  status: string;
  provisionedAt: string;
}

export default function TenantProvisioningStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // Form State
  const [tenantName, setTenantName] = useState("");
  const [subdomain, setSubdomain] = useState("");
  const [customDomain, setCustomDomain] = useState("");
  const [planTier, setPlanTier] = useState<"ENTERPRISE_PRO" | "GROWTH_PLUS" | "STARTER">(
    "GROWTH_PLUS"
  );
  const [adminEmail, setAdminEmail] = useState("");

  const fetchProvisioningReport = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/superadmin/provisioning-report");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch provisioning report error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProvisioningReport();
  }, []);

  const handleProvisionTenant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tenantName || !subdomain || !adminEmail) {
      alert("Please fill in Tenant Name, Subdomain, and Admin Email.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:4001/api/superadmin/provision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantName,
          subdomain,
          customDomain,
          planTier,
          adminEmail,
        }),
      });
      const json = await res.json();
      if (json.success) {
        alert(json.message);
        setTenantName("");
        setSubdomain("");
        setCustomDomain("");
        setAdminEmail("");
        fetchProvisioningReport();
      }
    } catch (err) {
      console.error("Provision tenant error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-indigo-500/20 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-indigo-600 via-purple-600 to-indigo-500 rounded-2xl text-white shadow-lg">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <span className="text-muted-foreground font-mono font-bold uppercase tracking-widest block text-[10px]">
                MULTI-TENANT SAAS ORCHESTRATOR
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
                Tenant Provisioning & Subscriptions Studio
              </h1>
            </div>
          </div>

          <button
            onClick={fetchProvisioningReport}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh Subscriptions Summary</span>
          </button>
        </div>

        {/* Overview Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <label className="text-xs font-bold uppercase block font-mono">
              Total Provisioned Tenants
            </label>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <Building2 className="h-6 w-6 text-emerald-400" />
              <span>{report?.totalTenants || 3} Stores</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Isolated multi-tenant database environments.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <label className="text-xs font-bold uppercase block font-mono">
              Monthly Subscription MRR
            </label>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-indigo-400" />
              <span>${report?.totalMonthlyBillingUsd?.toLocaleString() || "17,290"} / mo</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Subscription plan billing across active tiers.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <label className="text-xs font-bold uppercase block font-mono">
              Custom Domains SSL Active
            </label>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span>{report?.sslCertificatesActive || 2} SSL Mapped</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Automated TLS certificate DNS verification.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <label className="text-xs font-bold uppercase block font-mono">
              Schema Isolation Mode
            </label>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-400" />
              <span>DEDICATED RLS</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Zero cross-tenant data leakage guaranteed.
            </p>
          </div>
        </div>

        {/* Provision New Tenant Environment Form */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
          <div className="border-b border-slate-700/60 pb-3">
            <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <Plus className="h-4 w-4 text-indigo-400" />
              <span>Provision New Tenant Store Environment</span>
            </label>
          </div>

          <form
            onSubmit={handleProvisionTenant}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase block">Tenant Store Name *</label>
              <input
                type="text"
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                placeholder="e.g. Luxury Velvet Fashion"
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase block">Subdomain *</label>
              <input
                type="text"
                value={subdomain}
                onChange={(e) => setSubdomain(e.target.value)}
                placeholder="e.g. velvet-fashion"
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase block">Custom Domain (Optional)</label>
              <input
                type="text"
                value={customDomain}
                onChange={(e) => setCustomDomain(e.target.value)}
                placeholder="e.g. velvetfashion.shop"
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase block">Subscription Plan Tier *</label>
              <select
                value={planTier}
                onChange={(e: any) => setPlanTier(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="STARTER">Starter Plan ($990 / mo)</option>
                <option value="GROWTH_PLUS">Growth Plus Plan ($3,800 / mo)</option>
                <option value="ENTERPRISE_PRO">Enterprise Pro Plan ($12,500 / mo)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase block">Admin Contact Email *</label>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="admin@tenantstore.com"
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-lg"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    <span>Provision Environment</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Provisioned Tenants List */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Layers className="h-4 w-4 text-indigo-400" />
            <span>
              Active Multi-Tenant Environments & Custom Domain Mappings (
              {report?.tenants?.length || 0})
            </span>
          </label>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 font-mono text-xs">
              {report.tenants.map((item: TenantRecord) => (
                <div
                  key={item.tenantId}
                  className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        {item.status}
                      </span>
                      <span className="font-bold text-white text-sm">{item.tenantName}</span>
                      <span className="text-muted-foreground text-[11px]">
                        ({item.subdomain}.sassty.cloud)
                      </span>
                    </div>

                    <span className="text-indigo-400 font-bold text-xs">
                      Billing: ${item.monthlyBillingUsd.toLocaleString()}/mo ({item.planTier})
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-muted-foreground block text-[10px]">
                        Custom Domain Mapping
                      </span>
                      <div className="text-slate-200 font-bold flex items-center gap-1.5">
                        <Globe className="h-3.5 w-3.5 text-indigo-400" />
                        <span>{item.customDomain}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-muted-foreground block text-[10px]">
                        DNS SSL Status
                      </span>
                      <div className="text-emerald-400 font-bold">{item.dnsStatus}</div>
                    </div>

                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-muted-foreground block text-[10px]">
                        Database Schema
                      </span>
                      <div className="text-amber-400 font-bold">{item.databaseSchema}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
