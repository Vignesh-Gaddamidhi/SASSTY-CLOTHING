"use client";

import React, { useState, useEffect } from "react";
import {
  MessageSquare,
  Smile,
  Frown,
  AlertTriangle,
  Loader2,
  RefreshCw,
  Sparkles,
  Send,
  Star,
  CheckCircle2,
} from "lucide-react";

interface ReviewItem {
  id: string;
  rating: number;
  reviewText: string;
  sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE";
  sentimentScore: number;
  aspectCategory: string;
  extractedKeywords: string[];
  requiresEscalation: boolean;
  createdAt: string;
}

interface SentimentSummary {
  summary: {
    totalReviews: number;
    positiveCount: number;
    negativeCount: number;
    escalationCount: number;
    averageSentimentScore: number;
  };
  recentReviews: ReviewItem[];
}

export default function AIReviewSentimentStudio() {
  const [data, setData] = useState<SentimentSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const [rating, setRating] = useState<number>(1);
  const [reviewText, setReviewText] = useState<string>(
    "The shirt fabric felt cheap and it shrank significantly after the first cold wash!"
  );

  const fetchSentimentData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/ai/reviews/sentiment-summary");
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fetch sentiment error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleTestReviewAnalysis = async () => {
    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:4001/api/ai/reviews/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          productId: "p1",
          rating,
          reviewText,
        }),
      });

      const json = await res.json();
      if (json.success) {
        await fetchSentimentData();
      } else {
        alert(`Analysis Error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network Error: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    fetchSentimentData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <MessageSquare className="h-4 w-4" />
              <span>NLP Feedback & Review Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Automated Review Sentiment Analyzer
            </h1>
          </div>

          <button
            onClick={fetchSentimentData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Sentiment Metrics</span>
          </button>
        </div>

        {data && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Total Customer Reviews</span>
                <MessageSquare className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">
                {data.summary.totalReviews}
              </div>
              <div className="text-[11px] text-slate-400">Analyzed by worker engine</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Positive Sentiment</span>
                <Smile className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                {data.summary.positiveCount}
              </div>
              <div className="text-[11px] text-slate-400">High satisfaction reviews</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Negative Sentiment</span>
                <Frown className="h-4 w-4 text-red-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-red-400">
                {data.summary.negativeCount}
              </div>
              <div className="text-[11px] text-slate-400">Dissatisfied customer feedback</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Escalation Alerts</span>
                <AlertTriangle className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-amber-400">
                {data.summary.escalationCount}
              </div>
              <div className="text-[11px] text-slate-400">Flagged for manager support</div>
            </div>
          </div>
        )}

        {/* Input & Feeds Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Review Tester Box (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Simulate Customer Review Worker</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Star Rating (1 - 5)
                </label>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      className={`p-2 rounded-xl border flex items-center space-x-1 ${
                        rating >= s
                          ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                          : "bg-[#0f172a] text-slate-600 border-slate-700"
                      }`}
                    >
                      <Star className="h-4 w-4 fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Review Text
                </label>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  rows={4}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl p-3 text-white font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                onClick={handleTestReviewAnalysis}
                disabled={submitting}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Run NLP Sentiment Analysis</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Recent Analyzed Reviews List (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Processed Sentiment Feed</span>
            </h2>

            {loading || !data ? (
              <div className="py-16 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : data.recentReviews.length === 0 ? (
              <p className="text-xs text-slate-500 font-mono py-8 text-center">
                No customer reviews analyzed yet.
              </p>
            ) : (
              <div className="space-y-3">
                {data.recentReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2 text-xs"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-amber-400 flex items-center gap-0.5">
                          {rev.rating} <Star className="h-3 w-3 fill-current" />
                        </span>
                        <span className="text-slate-400 font-mono text-[10px]">
                          Aspect: {rev.aspectCategory || "General"}
                        </span>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          rev.sentiment === "POSITIVE"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                            : rev.sentiment === "NEGATIVE"
                              ? "bg-red-500/10 text-red-400 border border-red-500/30"
                              : "bg-slate-700 text-slate-300"
                        }`}
                      >
                        {rev.sentiment} ({rev.sentimentScore})
                      </span>
                    </div>

                    <p className="text-slate-200 leading-relaxed font-sans">"{rev.reviewText}"</p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {rev.extractedKeywords.map((kw, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 bg-slate-800 text-slate-300 border border-slate-700 rounded text-[10px] font-mono"
                        >
                          #{kw}
                        </span>
                      ))}

                      {rev.requiresEscalation && (
                        <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded text-[10px] font-bold uppercase">
                          Escalated to Support
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
