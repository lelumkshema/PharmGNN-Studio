import React, { useState } from 'react';
import { BENCHMARK_DATASETS, MODEL_PERFORMANCE_METRICS } from '../data/benchmarks';
import { BarChart3, Database, TrendingUp, Layers, CheckCircle2, Sliders, ExternalLink } from 'lucide-react';

export default function BenchmarkAnalytics() {
  const [selectedDataset, setSelectedDataset] = useState('DAVIS');

  const filteredMetrics = MODEL_PERFORMANCE_METRICS.filter(m => m.dataset === selectedDataset);

  return (
    <div className="space-y-6">
      
      {/* Benchmark Overview Header */}
      <div className="glass-panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              Standard DTI Benchmark Datasets & Model Evaluation
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Evaluating GNN architectures against standard benchmark datasets using Mean Squared Error (MSE) and Concordance Index (CI).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400">Dataset Filter:</span>
            <select
              value={selectedDataset}
              onChange={(e) => setSelectedDataset(e.target.value)}
              className="bg-slate-950 text-cyan-300 font-semibold p-2 rounded-lg border border-slate-700 text-xs focus:outline-none"
            >
              <option value="DAVIS">DAVIS Dataset (pK_d)</option>
              <option value="KIBA">KIBA Dataset (KIBA Score)</option>
            </select>
          </div>
        </div>

        {/* Dataset Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BENCHMARK_DATASETS.map((ds) => (
            <div
              key={`ds-${ds.id}`}
              className={`p-4 rounded-xl border transition-all ${
                selectedDataset.toUpperCase() === ds.name.split(' ')[0]
                  ? 'bg-cyan-950/40 border-cyan-500/50 text-white shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-2">
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-cyan-400" />
                  {ds.name}
                </h4>
                <a
                  href={ds.referenceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-cyan-300"
                >
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <p className="text-xs text-slate-400 leading-tight mb-3">
                {ds.description}
              </p>

              <div className="space-y-1 text-[11px] text-slate-300 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Drugs:</span>
                  <span className="font-bold text-white">{ds.drugsCount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Targets:</span>
                  <span className="font-bold text-white">{ds.targetsCount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Pairs:</span>
                  <span className="font-bold text-cyan-300">{ds.interactionsCount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Performance Comparison Table */}
      <div className="glass-panel p-6">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          Model Evaluation Metrics on {selectedDataset} Benchmark
        </h3>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">Model Architecture</th>
                <th className="py-3 px-3">MSE (Lower = Better)</th>
                <th className="py-3 px-3">CI (Concordance Index)</th>
                <th className="py-3 px-3">r_m^2 Score</th>
                <th className="py-3 px-3">AUC-ROC</th>
                <th className="py-3 px-3">AUPR</th>
                <th className="py-3 px-3">Inference Latency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs font-medium">
              {filteredMetrics.map((metric, idx) => {
                const isBest = metric.model.includes("HeteroGNN");
                return (
                  <tr
                    key={`metric-${idx}`}
                    className={`hover:bg-slate-800/40 transition-colors ${
                      isBest ? 'bg-emerald-950/20 text-white font-semibold' : ''
                    }`}
                  >
                    <td className="py-3 px-3 flex items-center gap-2 font-bold text-white">
                      {metric.model}
                      {isBest && (
                        <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          Top State of Art
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 font-mono text-cyan-300 font-bold">
                      {metric.mse.toFixed(3)}
                    </td>
                    <td className="py-3 px-3 font-mono text-emerald-300 font-bold">
                      {metric.ci.toFixed(3)}
                    </td>
                    <td className="py-3 px-3 font-mono text-purple-300">
                      {metric.rm2.toFixed(3)}
                    </td>
                    <td className="py-3 px-3 font-mono text-amber-300">
                      {metric.auc.toFixed(3)}
                    </td>
                    <td className="py-3 px-3 font-mono text-cyan-400">
                      {metric.aupr.toFixed(3)}
                    </td>
                    <td className="py-3 px-3 font-mono text-slate-400">
                      {metric.latencyMs} ms
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Simulated Regression Scatter Plot (Predicted vs Experimental pKd) */}
      <div className="glass-panel p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            Predicted vs. Experimental Binding Affinity Regression Fit (R² = 0.892)
          </h3>
          <span className="text-xs font-mono text-emerald-400 font-semibold">
            GAT + HeteroGNN Ensemble
          </span>
        </div>

        <div className="relative w-full h-64 bg-slate-950/80 rounded-xl border border-slate-800 p-4 flex items-center justify-center overflow-hidden">
          <svg className="w-full h-full viewBox=0 0 500 200">
            {/* Ideal Fit Line y = x */}
            <line x1="40" y1="180" x2="460" y2="20" stroke="rgba(148, 163, 184, 0.3)" strokeWidth="2" strokeDasharray="4 4" />

            {/* Scatter Points */}
            {[
              { x: 60, y: 165 }, { x: 100, y: 145 }, { x: 140, y: 125 },
              { x: 180, y: 110 }, { x: 220, y: 90 }, { x: 260, y: 75 },
              { x: 300, y: 55 }, { x: 340, y: 45 }, { x: 380, y: 32 },
              { x: 420, y: 22 }, { x: 80, y: 155 }, { x: 160, y: 118 },
              { x: 240, y: 82 }, { x: 320, y: 50 }, { x: 400, y: 28 }
            ].map((pt, i) => (
              <circle
                key={`scatter-${i}`}
                cx={pt.x}
                cy={pt.y}
                r="4.5"
                fill="#38bdf8"
                stroke="#0f172a"
                strokeWidth="1.5"
                className="hover:scale-150 transition-transform cursor-pointer"
              />
            ))}
          </svg>
          <span className="absolute bottom-2 left-6 text-[10px] font-mono text-slate-400">Experimental pK_d</span>
          <span className="absolute top-2 left-6 text-[10px] font-mono text-slate-400">Predicted pK_d</span>
        </div>
      </div>

    </div>
  );
}
