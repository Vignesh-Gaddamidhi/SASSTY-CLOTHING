"use client";

import React, { useState, useEffect } from "react";
import {
  FileCode,
  Save,
  Loader2,
  RefreshCw,
  CheckCircle2,
  Eye,
  Sparkles,
  Code2,
  Mail,
  Smartphone,
  MessageSquare,
  SendHorizontal,
} from "lucide-react";

interface TemplateItem {
  id: string;
  templateCode: string;
  channel: string;
  title: string;
  subjectTemplate?: string;
  bodyTemplate: string;
}

interface CompiledData {
  renderedSubject?: string;
  renderedBody: string;
}

export default function NotificationTemplateStudio() {
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [selectedTmpl, setSelectedTmpl] = useState<TemplateItem | null>(null);

  const [title, setTitle] = useState<string>("");
  const [templateCode, setTemplateCode] = useState<string>("ORDER_CONFIRMED");
  const [channel, setChannel] = useState<string>("EMAIL");
  const [subjectTemplate, setSubjectTemplate] = useState<string>("");
  const [bodyTemplate, setBodyTemplate] = useState<string>("");

  const [compiled, setCompiled] = useState<CompiledData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>("");

  const fetchTemplates = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/notifications/templates");
      const json = await res.json();
      if (json.success && json.data) {
        setTemplates(json.data);
        if (json.data.length > 0 && !selectedTmpl) {
          selectTemplate(json.data[0]);
        }
      }
    } catch (err) {
      console.error("Fetch templates error:", err);
    } finally {
      setLoading(false);
    }
  };

  const selectTemplate = (t: TemplateItem) => {
    setSelectedTmpl(t);
    setTitle(t.title);
    setTemplateCode(t.templateCode);
    setChannel(t.channel);
    setSubjectTemplate(t.subjectTemplate || "");
    setBodyTemplate(t.bodyTemplate);
    compilePreview(t.templateCode, t.channel, t.subjectTemplate, t.bodyTemplate);
  };

  const compilePreview = async (
    codeVal = templateCode,
    chanVal = channel,
    subjVal = subjectTemplate,
    bodyVal = bodyTemplate
  ) => {
    try {
      const res = await fetch("http://localhost:4001/api/notifications/templates/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateCode: codeVal,
          channel: chanVal,
          variables: {
            customerName: "Vignesh Gaddamidhi",
            orderNumber: "ORD-9281",
            grandTotal: "2,499",
            trackingNumber: "AWB9876543210",
            trackingUrl: "https://sassty.com/track/ORD-9281",
            courierName: "BlueDart Express",
            refundAmount: "2,499",
            transactionRef: "TXN_782910384",
            orderStatusUrl: "https://sassty.com/account/orders/ORD-9281",
          },
        }),
      });
      const json = await res.json();
      if (json.success) {
        setCompiled(json.data);
      }
    } catch (err) {
      console.error("Compile preview error:", err);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const handleSaveTemplate = async () => {
    setSaving(true);
    setStatusMsg("");
    try {
      const res = await fetch("http://localhost:4001/api/notifications/templates/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          templateCode,
          channel,
          title,
          subjectTemplate,
          bodyTemplate,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStatusMsg("Handlebars template updated and compiled successfully!");
        await fetchTemplates();
      }
    } catch (err: any) {
      alert(`Save Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <FileCode className="h-4 w-4" />
              <span>Dynamic Order Variable Compilation Suite</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Multi-Channel Template Engine Studio
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSaveTemplate}
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Save & Compile Template</span>
                </>
              )}
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Template Selector Directory (3 Cols) */}
          <div className="lg:col-span-3 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-5 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Code2 className="h-4 w-4 text-indigo-400" />
              <span>Template Registry</span>
            </h2>

            {loading ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="h-5 w-5 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="space-y-2 text-xs font-sans">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => selectTemplate(t)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      selectedTmpl?.id === t.id
                        ? "bg-indigo-600/20 border-indigo-500 text-white"
                        : "bg-[#0f172a] border-slate-700/80 text-slate-400 hover:text-white"
                    }`}
                  >
                    <div className="font-bold text-xs">{t.title}</div>
                    <div className="text-[10px] font-mono text-indigo-400 pt-0.5">
                      {t.channel} • {t.templateCode}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Template Editor (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Handlebars Syntax Editor</span>
            </h2>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Template Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Event Trigger
                  </label>
                  <select
                    value={templateCode}
                    onChange={(e) => setTemplateCode(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono text-[11px]"
                  >
                    <option value="ORDER_CONFIRMED">ORDER_CONFIRMED</option>
                    <option value="SHIPMENT_DISPATCHED">SHIPMENT_DISPATCHED</option>
                    <option value="REFUND_ISSUED">REFUND_ISSUED</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Channel
                  </label>
                  <select
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono text-[11px]"
                  >
                    <option value="EMAIL">EMAIL</option>
                    <option value="SMS">SMS</option>
                    <option value="WHATSAPP">WHATSAPP</option>
                    <option value="TELEGRAM">TELEGRAM</option>
                  </select>
                </div>
              </div>

              {channel === "EMAIL" && (
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Subject Line Handlebars Template
                  </label>
                  <input
                    type="text"
                    value={subjectTemplate}
                    onChange={(e) => {
                      setSubjectTemplate(e.target.value);
                      compilePreview(templateCode, channel, e.target.value, bodyTemplate);
                    }}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                  />
                </div>
              )}

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1 flex items-center justify-between">
                  <span>Body Handlebars Template</span>
                  <span className="text-[9px] text-indigo-400 font-mono">
                    Variables:{" "}
                    {`{{customerName}}, {{orderNumber}}, {{grandTotal}}, {{trackingUrl}}`}
                  </span>
                </label>
                <textarea
                  rows={8}
                  value={bodyTemplate}
                  onChange={(e) => {
                    setBodyTemplate(e.target.value);
                    compilePreview(templateCode, channel, subjectTemplate, e.target.value);
                  }}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl p-3 text-white font-mono text-xs leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* Real-time Rendered Live Preview (4 Cols) */}
          <div className="lg:col-span-4 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Eye className="h-4 w-4 text-emerald-400" />
              <span>Real-Time Variable Preview</span>
            </h2>

            <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-3 font-sans text-xs">
              {compiled?.renderedSubject && (
                <div className="border-b border-slate-800 pb-2">
                  <span className="text-[10px] text-slate-500 font-mono block">SUBJECT</span>
                  <span className="font-bold text-white text-xs">{compiled.renderedSubject}</span>
                </div>
              )}

              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-mono block">BODY PAYLOAD</span>
                <p className="text-slate-200 leading-relaxed font-mono whitespace-pre-line text-[11px] bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                  {compiled?.renderedBody || "Type body template to compile preview..."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
