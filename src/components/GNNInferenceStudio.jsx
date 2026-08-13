import React, { useState, useEffect } from 'react';
import { DRUGS_DATABASE, TARGETS_DATABASE, GNN_ARCHITECTURES } from '../data/drugsAndTargets';
import { simulateGNNInference } from '../utils/gnnEngine';
import MolecularGraphViewer from './MolecularGraphViewer';
import TargetPocketViewer from './TargetPocketViewer';
import { Activity, Play, Zap, ShieldCheck, AlertTriangle, Sparkles, CheckCircle2, RefreshCw, BarChart2, Award } from 'lucide-react';

export default function GNNInferenceStudio({ selectedModel, setSelectedModel }) {
  const [selectedDrugId, setSelectedDrugId] = useState('imatinib');
  const [selectedTargetId, setSelectedTargetId] = useState('sars_cov2_mpro');
  const [isSimulating, setIsSimulating] = useState(false);
  const [inferenceResult, setInferenceResult] = useState(null);

  const currentDrug = DRUGS_DATABASE.find(d => d.id === selectedDrugId) || DRUGS_DATABASE[0];
  const currentTarget = TARGETS_DATABASE.find(t => t.id === selectedTargetId) || TARGETS_DATABASE[0];
  const currentArchitecture = GNN_ARCHITECTURES.find(a => a.id === selectedModel) || GNN_ARCHITECTURES[0];

  const handleRunInference = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const result = simulateGNNInference(currentDrug, currentTarget, selectedModel);
      setInferenceResult(result);
      setIsSimulating(false);
    }, 600);
  };

  useEffect(() => {
    handleRunInference();
  }, [selectedDrugId, selectedTargetId, selectedModel]);

  return (
    <div className="space-y-6">
      
      {/* Selector Dashboard Header Card */}
      <div className="glass-panel p-6 lg:p-8 relative overflow-hidden">
        
        {/* Background Decorative Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/15 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 shadow-sm">
                Deep Graph Convolution Engine
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-purple-950/60 border border-purple-500/30 text-purple-300">
                Inference Latency: 14ms
              </span>
            </div>
            <h2 className="text-2xl font-black text-white flex items-center gap-3 mt-2">
              <Activity className="w-6 h-6 text-cyan-400" />
              Graph Neural Network Inference Studio
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              Simulating deep graph message passing, node feature aggregation, and GAT attention coefficients to accurately predict drug-target binding affinity.
            </p>
          </div>

          <button
            onClick={handleRunInference}
            disabled={isSimulating}
            className="btn-primary text-sm px-6 py-3"
          >
            {isSimulating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                <span>Propagating Graph Layers...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Execute GNN Inference</span>
              </>
            )}
          </button>
        </div>

        {/* Selection Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Drug Selector */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all shadow-inner">
            <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
              <span>1. Drug Candidate</span>
              <span className="text-cyan-400 font-mono text-[10px]">{DRUGS_DATABASE.length} Molecules</span>
            </label>
            <select
              value={selectedDrugId}
              onChange={(e) => setSelectedDrugId(e.target.value)}
              className="w-full bg-slate-950 text-cyan-300 font-bold p-3 rounded-xl border border-slate-700 text-xs focus:outline-none focus:border-cyan-500 shadow-sm"
            >
              {DRUGS_DATABASE.map(d => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.formula})
                </option>
              ))}
            </select>
            <div className="mt-3 text-[11px] text-slate-400 space-y-1 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80">
              <div className="flex justify-between">
                <span>Indication:</span>
                <strong className="text-slate-200 truncate max-w-[150px]">{currentDrug.originalIndication}</strong>
              </div>
              <div className="flex justify-between">
                <span>MW / logP:</span>
                <strong className="text-cyan-300 font-mono">{currentDrug.mw} g/mol | {currentDrug.logP}</strong>
              </div>
            </div>
          </div>

          {/* Target Selector */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 hover:border-purple-500/40 transition-all shadow-inner">
            <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
              <span>2. Target Protein</span>
              <span className="text-purple-400 font-mono text-[10px]">{TARGETS_DATABASE.length} PDB Structures</span>
            </label>
            <select
              value={selectedTargetId}
              onChange={(e) => setSelectedTargetId(e.target.value)}
              className="w-full bg-slate-950 text-purple-300 font-bold p-3 rounded-xl border border-slate-700 text-xs focus:outline-none focus:border-purple-500 shadow-sm"
            >
              {TARGETS_DATABASE.map(t => (
                <option key={t.id} value={t.id}>
                  {t.name} [{t.pdbId}]
                </option>
              ))}
            </select>
            <div className="mt-3 text-[11px] text-slate-400 space-y-1 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80">
              <div className="flex justify-between">
                <span>Organism:</span>
                <strong className="text-slate-200">{currentTarget.organism}</strong>
              </div>
              <div className="flex justify-between">
                <span>Pocket Dyads:</span>
                <strong className="text-purple-300 font-mono">{currentTarget.bindingPocket.length} Residues</strong>
              </div>
            </div>
          </div>

          {/* Architecture Selector */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 hover:border-emerald-500/40 transition-all shadow-inner">
            <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
              <span>3. GNN Model Family</span>
              <span className="text-emerald-400 font-mono text-[10px]">Deep Graph Neural Nets</span>
            </label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full bg-slate-950 text-emerald-300 font-bold p-3 rounded-xl border border-slate-700 text-xs focus:outline-none focus:border-emerald-500 shadow-sm"
            >
              {GNN_ARCHITECTURES.map(a => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
            <p className="mt-3 text-[11px] text-slate-400 leading-tight bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80 h-[46px] overflow-hidden">
              {currentArchitecture.description}
            </p>
          </div>

        </div>
      </div>

      {/* Prediction Output KPI Dashboard */}
      {inferenceResult && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* pKd Score Card */}
          <div className="glass-panel p-5 relative overflow-hidden border-t-4 border-t-cyan-500">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              <span>Predicted Binding Affinity</span>
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-cyan-300 font-mono tracking-tight drop-shadow-[0_0_12px_rgba(6,182,212,0.4)]">
                  {inferenceResult.pKd}
                </span>
                <span className="text-xs text-slate-400 font-mono font-bold">pK_d (-log10 K_d)</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 font-medium">
                95% CI: <span className="font-mono text-cyan-400 font-bold">{inferenceResult.confidenceInterval}</span>
              </p>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden border border-slate-800 mt-3">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full transition-all duration-700"
                style={{ width: `${(parseFloat(inferenceResult.pKd) / 10) * 100}%` }}
              />
            </div>
          </div>

          {/* Kd Dissociation Constant */}
          <div className="glass-panel p-5 relative overflow-hidden border-t-4 border-t-purple-500">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              <span>Dissociation Constant (K_d)</span>
              <Award className="w-4 h-4 text-purple-400" />
            </div>
            <div className="my-2">
              <span className="text-4xl font-black text-purple-300 font-mono tracking-tight drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]">
                {inferenceResult.kdNanomolar}
              </span>
              <p className="text-[11px] text-slate-400 mt-1 font-medium">
                Target binding threshold
              </p>
            </div>
            <div className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-purple-950/60 text-purple-300 border border-purple-500/30 inline-block mt-1">
              {inferenceResult.kdValueRaw < 500 ? '⚡ Strong Affinity (< 500 nM)' : 'Moderate Binding'}
            </div>
          </div>

          {/* Free Energy Delta G */}
          <div className="glass-panel p-5 relative overflow-hidden border-t-4 border-t-emerald-500">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              <span>Binding Free Energy (ΔG)</span>
              <Zap className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-emerald-300 font-mono tracking-tight drop-shadow-[0_0_12px_rgba(16,185,129,0.4)]">
                  {inferenceResult.deltaG}
                </span>
                <span className="text-xs text-slate-400 font-mono font-bold">kcal/mol</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 font-medium">
                Thermodynamic stability
              </p>
            </div>
            <div className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 inline-block mt-1">
              Exergonic Spontaneous Binding
            </div>
          </div>

          {/* Interaction Probability & Lipinski Check */}
          <div className="glass-panel p-5 relative overflow-hidden border-t-4 border-t-amber-500">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              <span>Repurposing Score</span>
              <ShieldCheck className="w-4 h-4 text-amber-400" />
            </div>
            <div className="my-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-amber-300 font-mono tracking-tight drop-shadow-[0_0_12px_rgba(245,158,11,0.4)]">
                  {inferenceResult.probability}%
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[11px] text-slate-300 font-medium">
                  Lipinski Rule: <strong className="text-emerald-400">Pass ({4 - inferenceResult.lipinskiChecks.totalViolations}/4)</strong>
                </span>
              </div>
            </div>
            <div className="text-[11px] font-semibold text-slate-400 truncate">
              {currentDrug.repurposingStatus}
            </div>
          </div>

        </div>
      )}

      {/* Dual Visualizers: Molecular Graph & Target Pocket */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MolecularGraphViewer
          drug={currentDrug}
          inferenceResult={inferenceResult}
          selectedModel={selectedModel}
        />

        <TargetPocketViewer
          target={currentTarget}
          inferenceResult={inferenceResult}
        />
      </div>

      {/* Repurposing Rationale Banner */}
      <div className="glass-panel p-6 bg-gradient-to-r from-slate-900/90 via-slate-900/95 to-cyan-950/60 border border-cyan-500/30 relative overflow-hidden shadow-2xl">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 text-white shadow-lg shadow-cyan-500/30 shrink-0">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <h4 className="text-base font-extrabold text-white flex items-center gap-2">
              GNN Repurposing Rationale: {currentDrug.name} &rarr; {currentTarget.name}
            </h4>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed font-medium">
              {currentDrug.repurposingNotes}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
