"use client";

import { useState } from "react";
import { GeneratorForm } from "@/components/ai/GeneratorForm";
import { GeneratedPlanCard } from "@/components/ai/GeneratedPlanCard";
import { Toast } from "@/components/ui/Toast";
import { generatePlayPlan } from "@/app/actions";
import type { GeneratedPlan, PlanInput } from "@/lib/types";

function ShimmerLoader() {
  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="text-center py-6">
        <div className="text-5xl animate-spin inline-block mb-3">🤔</div>
        <p className="font-bold text-slate-600 text-lg">Finding the perfect games...</p>
        <p className="text-slate-400 text-sm mt-1">Consulting our traditional games expert</p>
      </div>
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white rounded-3xl p-5 space-y-3 border border-slate-100">
          <div className="shimmer h-6 w-2/3 rounded-xl" />
          <div className="shimmer h-4 w-full rounded-lg" />
          <div className="shimmer h-4 w-5/6 rounded-lg" />
          <div className="shimmer h-4 w-4/5 rounded-lg" />
        </div>
      ))}
    </div>
  );
}

export default function AIGeneratorPage() {
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const handleGenerate = async (input: PlanInput) => {
    setLoading(true);
    setError(null);
    setPlan(null);
    try {
      const result = await generatePlayPlan(input);
      setPlan(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleNewPlan = () => {
    setPlan(null);
    setError(null);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 animate-fadeIn">
      {/* Header */}
      <div className="mb-6 text-center">
        <div className="text-5xl mb-2">✨</div>
        <h1 className="font-black text-3xl text-slate-800 mb-1">AI Play Generator</h1>
        <p className="text-slate-500 text-sm">
          Tell us about your group and we will recommend 3 perfect traditional Indian games
        </p>
      </div>

      {!plan && !loading && (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
          <GeneratorForm onSubmit={handleGenerate} loading={loading} />
        </div>
      )}

      {loading && <ShimmerLoader />}

      {error && !loading && (
        <div className="bg-coral-light border-2 border-coral/30 rounded-3xl p-6 text-center animate-slideUp">
          <div className="text-4xl mb-3">😕</div>
          <p className="font-bold text-coral-dark text-lg mb-1">Oops, something went wrong</p>
          <p className="text-coral-dark/80 text-sm mb-4">{error}</p>
          <button
            onClick={handleNewPlan}
            className="bg-coral text-white font-bold px-5 py-2.5 rounded-2xl hover:bg-coral-dark transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {plan && !loading && (
        <GeneratedPlanCard
          plan={plan}
          onNewPlan={handleNewPlan}
          onToast={setToast}
        />
      )}

      {toast && <Toast message={toast} type="success" onClose={() => setToast(null)} />}
    </div>
  );
}
