"use client";

import React, { useState } from "react";
import {
  Lock,
  Unlock,
  KeyRound,
  ShieldCheck,
  Eye,
  EyeOff,
  Copy,
  Check,
  Loader2,
  Code2,
} from "lucide-react";

export default function FieldEncryptionStudioPage() {
  const [plaintextInput, setPlaintextInput] = useState<string>("4111111111114242");
  const [fieldType, setFieldType] = useState<"CARD" | "PHONE" | "EMAIL" | "TAX">("CARD");
  const [encryptedEnvelope, setEncryptedEnvelope] = useState<any>(null);
  const [decryptedOutput, setDecryptedOutput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleEncrypt = async () => {
    setLoading(true);
    setDecryptedOutput("");
    try {
      const res = await fetch("http://localhost:4001/api/security/encrypt-field", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plaintext: plaintextInput,
          fieldType,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setEncryptedEnvelope(json.data);
      }
    } catch (err: any) {
      alert(`Encryption Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDecrypt = async () => {
    if (!encryptedEnvelope?.envelope?.envelopeString) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/security/decrypt-field", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          envelopeString: encryptedEnvelope.envelope.envelopeString,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setDecryptedOutput(json.data.plaintext);
      }
    } catch (err: any) {
      alert(`Decryption Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const copyEnvelope = () => {
    if (encryptedEnvelope?.envelope?.envelopeString) {
      navigator.clipboard.writeText(encryptedEnvelope.envelope.envelopeString);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <KeyRound className="h-4 w-4" />
              <span>AES-256-GCM Field-Level Cryptography Suite</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Field Data Encryption & PII Masking
            </h1>
          </div>

          <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3 py-1.5 rounded-xl text-xs font-mono font-bold">
            <ShieldCheck className="h-4 w-4" />
            <span>256-Bit Key & 128-Bit GCM Auth Tag</span>
          </div>
        </div>

        {/* Studio Interactive Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input & Encryption Column */}
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                <Lock className="h-4 w-4 text-indigo-400" />
                <span>Field Plaintext Input</span>
              </span>

              <select
                value={fieldType}
                onChange={(e: any) => setFieldType(e.target.value)}
                className="bg-[#0f172a] border border-slate-700 text-white font-mono text-xs px-2.5 py-1 rounded-lg"
              >
                <option value="CARD">CARD (PII Token)</option>
                <option value="PHONE">PHONE Number</option>
                <option value="EMAIL">EMAIL Address</option>
                <option value="TAX">TAX GSTIN/SSN</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-mono text-slate-400 block uppercase">
                Raw Sensitive Plaintext
              </label>
              <input
                type="text"
                value={plaintextInput}
                onChange={(e) => setPlaintextInput(e.target.value)}
                placeholder="Enter sensitive field payload..."
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-3 text-white font-mono text-xs outline-none focus:border-indigo-500"
              />
            </div>

            <button
              onClick={handleEncrypt}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase text-xs tracking-wider flex items-center justify-center space-x-2 transition-all shadow-md"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  <span>Encrypt Field Payload (AES-256-GCM)</span>
                </>
              )}
            </button>

            {/* Masked UI Preview */}
            {encryptedEnvelope && (
              <div className="p-4 bg-[#0f172a] border border-slate-700 rounded-2xl space-y-2">
                <span className="text-[10px] font-mono text-slate-400 block uppercase">
                  UI Display Masked Preview
                </span>
                <div className="text-sm font-mono font-bold text-amber-400">
                  {encryptedEnvelope.maskedPreview}
                </div>
              </div>
            )}
          </div>

          {/* Cipher Envelope & Decryption Column */}
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                <Code2 className="h-4 w-4 text-emerald-400" />
                <span>AES-256 Envelope Ciphertext</span>
              </span>

              {encryptedEnvelope && (
                <button
                  onClick={copyEnvelope}
                  className="p-1.5 bg-[#0f172a] border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-mono flex items-center space-x-1"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? "Copied" : "Copy Envelope"}</span>
                </button>
              )}
            </div>

            {encryptedEnvelope ? (
              <div className="space-y-4">
                <div className="p-4 bg-[#0f172a] border border-slate-800 rounded-2xl font-mono text-[11px] text-slate-300 break-all space-y-2">
                  <div className="text-[10px] text-indigo-400 font-bold uppercase">
                    Envelope Format String
                  </div>
                  <div>{encryptedEnvelope.envelope.envelopeString}</div>
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono text-[10px]">
                  <div className="p-3 bg-[#0f172a] border border-slate-800 rounded-xl space-y-1">
                    <span className="text-slate-500 block">IV (Base64)</span>
                    <span className="text-slate-200 block truncate">
                      {encryptedEnvelope.envelope.iv}
                    </span>
                  </div>
                  <div className="p-3 bg-[#0f172a] border border-slate-800 rounded-xl space-y-1">
                    <span className="text-slate-500 block">Auth Tag (Base64)</span>
                    <span className="text-slate-200 block truncate">
                      {encryptedEnvelope.envelope.authTag}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleDecrypt}
                  disabled={loading}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-bold uppercase text-xs tracking-wider flex items-center justify-center space-x-2 transition-all shadow-md"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Unlock className="h-4 w-4" />
                      <span>Verify & Decrypt Cipher Envelope</span>
                    </>
                  )}
                </button>

                {decryptedOutput && (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400 font-mono text-xs space-y-1">
                    <span className="text-[10px] uppercase text-emerald-500 block">
                      Decrypted Plaintext Output
                    </span>
                    <div className="font-bold text-sm text-white">{decryptedOutput}</div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-16 text-center text-slate-500 font-mono text-xs">
                Enter plaintext and click Encrypt to generate an AES-256 envelope.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
