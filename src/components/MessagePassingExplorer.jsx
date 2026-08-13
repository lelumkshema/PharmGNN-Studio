import React, { useState } from 'react';
import katex from 'katex';
import { Cpu, Play, SkipForward, SkipBack, Layers, Sparkles, ChevronRight, CheckCircle, Code } from 'lucide-react';

export default function MessagePassingExplorer({ inferenceResult, selectedModel }) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = inferenceResult?.messagePassingSteps || [
    {
      step: 0,
      title: "1. Feature Representation Initialization",
      description: "Initial node state matrix H^(0) constructed from atomic properties.",
      tensorShape: "Nodes: [N, 16] | Edges: [E, 6]"
    }
  ];

  // Helper to render KaTeX formula
  const renderMath = (texFormula) => {
    try {
      return { __html: katex.renderToString(texFormula, { throwOnError: false, displayMode: true }) };
    } catch (err) {
      return { __html: `<code class="text-cyan-300 font-mono">${texFormula}</code>` };
    }
  };

  const formulas = {
    gat: `\\alpha_{uv} = \\frac{\\exp\\left(\\text{LeakyReLU}\\left(\\mathbf{a}^T [W h_u \\parallel W h_v]\\right)\\right)}{\\sum_{k \\in \\mathcal{N}(v)} \\exp\\left(\\text{LeakyReLU}\\left(\\mathbf{a}^T [W h_k \\parallel W h_v]\\right)\\right)}`,
    gcn: `h_v^{(l+1)} = \\sigma \\left( W^{(l)} \\cdot \\sum_{u \\in \\mathcal{N}(v) \\cup \\{v\\}} \\frac{1}{\\sqrt{\\tilde{D}_{vv}\\tilde{D}_{uu}}} h_u^{(l)} \\right)`,
    mpnn: `m_v^{(l+1)} = \\sum_{w \\in \\mathcal{N}(v)} M_l\\left(h_v^{(l)}, h_w^{(l)}, e_{vw}\\right), \\quad h_v^{(l+1)} = U_l\\left(h_v^{(l)}, m_v^{(l+1)}\\right)`,
    heterognn: `h_v^{(l+1)} = \\sigma \\left( W_0^{(l)} h_v^{(l)} + \\sum_{r \\in R} \\sum_{u \\in \\mathcal{N}_r(v)} \\frac{1}{c_{v,r}} W_r^{(l)} h_u^{(l)} \\right)`
  };

  const currentFormula = formulas[selectedModel] || formulas.gat;

  return (
    <div className="space-y-6">
      
      {/* Step Explorer Main Panel */}
      <div className="glass-panel p-6">
        
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-cyan-400" />
              Step-by-Step GNN Message Passing Explainer
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Visualizing how Graph Convolution & Attention layers aggregate molecular node features across chemical bonds.
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
              disabled={currentStep === 0}
              className="btn-secondary disabled:opacity-40 disabled:cursor-not-allowed text-xs"
            >
              <SkipBack className="w-3.5 h-3.5" />
              <span>Previous Step</span>
            </button>

            <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-cyan-300">
              Step {currentStep + 1} / {steps.length}
            </span>

            <button
              onClick={() => setCurrentStep(prev => Math.min(steps.length - 1, prev + 1))}
              disabled={currentStep === steps.length - 1}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed text-xs"
            >
              <span>Next Step</span>
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* KaTeX Mathematical Formulation Banner */}
        <div className="mb-6 p-4 rounded-xl bg-slate-950/90 border border-cyan-500/30 overflow-x-auto custom-scrollbar">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5 text-cyan-400" />
              Mathematical Propagation Formula for {selectedModel.toUpperCase()}
            </span>
            <span className="text-[11px] font-mono text-cyan-300 font-semibold">
              KaTeX Rendered
            </span>
          </div>

          <div
            className="text-center py-2 text-cyan-200"
            dangerouslySetInnerHTML={renderMath(currentFormula)}
          />
        </div>

        {/* Step Progress Visual Tracker */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-6">
          {steps.map((st, idx) => {
            const isCompleted = idx < currentStep;
            const isCurrent = idx === currentStep;

            return (
              <button
                key={`step-btn-${idx}`}
                onClick={() => setCurrentStep(idx)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isCurrent
                    ? 'bg-cyan-950/60 border-cyan-500/60 text-white shadow-lg shadow-cyan-500/10'
                    : isCompleted
                    ? 'bg-slate-900/80 border-slate-700 text-slate-300'
                    : 'bg-slate-950/40 border-slate-800 text-slate-500 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                    Step 0{idx + 1}
                  </span>
                  {isCompleted && <CheckCircle className="w-3 h-3 text-emerald-400" />}
                </div>
                <p className="text-xs font-semibold truncate">{st.title.split('.')[1] || st.title}</p>
              </button>
            );
          })}
        </div>

        {/* Current Step Detailed Card */}
        {steps[currentStep] && (
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-950/90 border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <Cpu className="w-32 h-32 text-cyan-400" />
            </div>

            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold">
                  {steps[currentStep].tensorShape}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">
                {steps[currentStep].title}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                {steps[currentStep].description}
              </p>

              {/* Tensor State Simulation Graphic */}
              <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Simulated Tensor Transformation Pipeline
                </h4>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 border border-slate-800">
                    Input X_i ∈ ℝ^(16)
                  </span>
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                  <span className="px-3 py-1.5 rounded-lg bg-blue-950 text-blue-300 border border-blue-800">
                    Linear Projection W · X_i
                  </span>
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                  <span className="px-3 py-1.5 rounded-lg bg-purple-950 text-purple-300 border border-purple-800">
                    Attention Softmax α_ij
                  </span>
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                  <span className="px-3 py-1.5 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800">
                    Output h_i^(l+1) ∈ ℝ^(64)
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
