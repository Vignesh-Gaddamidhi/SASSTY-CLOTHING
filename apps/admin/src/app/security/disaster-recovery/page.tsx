"use client";

import React, { useState, useEffect } from "react";
import {
  Database,
  ShieldCheck,
  RefreshCw,
  Loader2,
  HardDrive,
  Download,
  RotateCcw,
  CheckCircle2,
  Cloud,
  Lock,
  Clock,
  Key,
} from "lucide-react";

interface BackupRecord {
  id: string;
  filename: string;
  fileSizeBytes: number;
  formattedSize: string;
  sha256Checksum: string;
  isEncrypted: boolean;
  encryptionAlgorithm: string;
  cloudStorageStatus: string;
  createdAt: string;
}

export default function DisasterRecoveryStudioPage() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [backingUp, setBackingUp] = useState<boolean>(false);
  const [restoringId, setRestoringId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const fetchMetrics = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/security/disaster-recovery/metrics");
      const json = await res.json();
      if (json.success && json.data) {
        setMetrics(json.data);
      }
    } catch (err) {
      console.error("Fetch DR metrics error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  const handleTriggerBackup = async () => {
    setBackingUp(true);
    setStatusMessage("");
    try {
      const res = await fetch("http://localhost:4001/api/security/disaster-recovery/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tenantId: "11111111-1111-1111-1111-111111111111" }),
      });

      const json = await res.json();
      if (json.success) {
        setStatusMessage(
          `Instant PostgreSQL snapshot created and encrypted successfully! (ID: ${json.data.id})`
        );
        fetchMetrics();
      }
    } catch (err: any) {
      alert(`Backup Error: ${err.message}`);
    } finally {
      setBackingUp(false);
    }
  };

  const handleRestore = async (backupId: string) => {
    if (
      !confirm(
        `Are you sure you want to restore the database from backup '${backupId}'? Current state will be overwritten.`
      )
    ) {
      return;
    }

    setRestoringId(backupId);
    setStatusMessage("");
    try {
      const res = await fetch("http://localhost:4001/api/security/disaster-recovery/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ backupId }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setStatusMessage(json.data.details);
      }
    } catch (err: any) {
      alert(`Restore Error: ${err.message}`);
    } finally {
      setRestoringId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <HardDrive className="h-4 w-4" />
              <span>Automated PostgreSQL Snapshot & Off-Site Cloud Storage</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Database Disaster Recovery Studio
            </h1>
          </div>

          <button
            onClick={handleTriggerBackup}
            disabled={backingUp}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
          >
            {backingUp ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Database className="h-4 w-4" />
            )}
            <span>Trigger Instant Database Snapshot</span>
          </button>
        </div>

        {statusMessage && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400 font-mono text-xs flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* DR Status Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Off-Site Cloud Storage Status
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <Cloud className="h-6 w-6" />
              <span>{metrics?.cloudSyncStatus || "SYNCHRONIZED"}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Encrypted dumps replicated to off-site S3 storage.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Point-in-Time Recovery (PITR)
            </span>
            <div className="text-2xl font-bold font-mono text-indigo-400">35-Day Retention</div>
            <p className="text-[11px] text-slate-400 font-sans">
              Neon PostgreSQL WAL logs enable recovery to any second.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Encryption Protocol
            </span>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Lock className="h-5 w-5" />
              <span>AES-256-CBC</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              All backup files encrypted with SHA-256 checksum tags.
            </p>
          </div>
        </div>

        {/* Backup Registry Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Database className="h-4 w-4 text-indigo-400" />
            <span>
              Encrypted Backup Archives & 1-Click Restore Point ({metrics?.registry?.length || 0})
            </span>
          </h2>

          {loading || !metrics ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-3 font-mono text-xs">
              {metrics.registry.map((bak: BackupRecord) => (
                <div
                  key={bak.id}
                  className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-bold rounded text-[10px]">
                        {bak.encryptionAlgorithm}
                      </span>
                      <span className="font-bold text-white text-xs">{bak.filename}</span>
                    </div>

                    <div className="text-[10px] text-slate-400 flex items-center space-x-4 pt-1">
                      <span>
                        Size: <strong className="text-slate-200">{bak.formattedSize}</strong>
                      </span>
                      <span>
                        SHA-256:{" "}
                        <strong className="text-slate-200">
                          {bak.sha256Checksum.slice(0, 16)}...
                        </strong>
                      </span>
                      <span>
                        Created:{" "}
                        <strong className="text-slate-200">
                          {new Date(bak.createdAt).toLocaleString("en-IN")}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 flex-shrink-0">
                    <button
                      onClick={() => handleRestore(bak.id)}
                      disabled={restoringId === bak.id}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs flex items-center space-x-1.5 transition-all shadow-sm"
                    >
                      {restoringId === bak.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <RotateCcw className="h-3.5 w-3.5" />
                      )}
                      <span>1-Click Restore</span>
                    </button>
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
