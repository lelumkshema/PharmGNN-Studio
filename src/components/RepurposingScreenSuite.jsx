import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { DRUGS_DATABASE, TARGETS_DATABASE } from '../data/drugsAndTargets';
import { REPURPOSING_CASE_STUDIES } from '../data/benchmarks';
import { simulateGNNInference } from '../utils/gnnEngine';
import { Search, Play, Trophy, Sparkles, ShieldCheck, CheckCircle2, ArrowUpRight, BarChart2, Filter } from 'lucide-react';

export default function RepurposingScreenSuite({ selectedModel }) {
  const [targetId, setTargetId] = useState('sars_cov2_mpro');
  const [isScreening, setIsScreening] = useState(false);
  const [screenResults, setScreenResults] = useState(null);
  const [filterQuery, setFilterQuery] = useState('');

  const selectedTarget = TARGETS_DATABASE.find(t => t.id === targetId) || TARGETS_DATABASE[0];

  const handleRunBatchScreen = () => {
    setIsScreening(true);
    setScreenResults(null);

    setTimeout(() => {
      const results = DRUGS_DATABASE.map(drug => {
        const inf = simulateGNNInference(drug, selectedTarget, selectedModel);
        return {
          drug,
          pKd: parseFloat(inf.pKd),
          kdNanomolar: inf.kdNanomolar,
          deltaG: parseFloat(inf.deltaG),
          probability: parseFloat(inf.probability),
          lipinski: inf.lipinskiChecks
        };
      });

      // Sort by pKd descending
      results.sort((a, b) => b.pKd - a.pKd);

      setScreenResults(results);
      setIsScreening(false);

      // Trigger confetti celebration
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 800);
  };

  const filteredResults = screenResults?.filter(res => 
    res.drug.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
    res.drug.originalIndication.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Screening Header & Controls */}
      <div className="glass-panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Search className="w-5 h-5 text-cyan-400" />
              Virtual High-Throughput Screen for Drug Repurposing
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Batch inference using GNN graph representations to discover novel off-target therapeutic uses for FDA-approved drugs.
            </p>
          </div>

          <button
            onClick={handleRunBatchScreen}
            disabled={isScreening}
            className="btn-primary"
          >
            {isScreening ? (
              <span>Screening Library...</span>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Run Virtual Screening</span>
              </>
            )}
          </button>
        </div>

        {/* Target Selection & Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Target Protein:
            </span>
            <select
              value={targetId}
              onChange={(e) => setTargetId(e.target.value)}
              className="bg-slate-950 text-cyan-300 font-semibold p-2 rounded-lg border border-slate-700 text-xs focus:outline-none"
            >
              {TARGETS_DATABASE.map(t => (
                <option key={t.id} value={t.id}>
                  {t.name} [{t.pdbId}]
                </option>
              ))}
            </select>
          </div>

          {screenResults && (
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Filter candidates..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="bg-slate-950 text-xs text-white px-3 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500 w-48"
              />
            </div>
          )}
        </div>
      </div>

      {/* Screen Leaderboard Results */}
      {screenResults && (
        <div className="glass-panel p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              Ranked Screening Candidates for {selectedTarget.name} ({filteredResults.length} hits)
            </h3>
            <span className="text-xs font-mono text-cyan-300 font-semibold">
              Top Pick: <strong className="text-white">{screenResults[0].drug.name}</strong> ({screenResults[0].pKd} pK_d)
            </span>
          </div>

          {/* Leaderboard Table */}
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-3">Rank</th>
                  <th className="py-3 px-3">Drug Candidate</th>
                  <th className="py-3 px-3">Original Indication</th>
                  <th className="py-3 px-3">Predicted pK_d</th>
                  <th className="py-3 px-3">K_d (nM)</th>
                  <th className="py-3 px-3">ΔG (kcal/mol)</th>
                  <th className="py-3 px-3">Probability</th>
                  <th className="py-3 px-3">Lipinski</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs font-medium">
                {filteredResults.map((item, idx) => {
                  const isTop3 = idx < 3;
                  return (
                    <tr
                      key={`hit-${item.drug.id}`}
                      className={`hover:bg-slate-800/40 transition-colors ${
                        isTop3 ? 'bg-cyan-950/20 font-semibold' : ''
                      }`}
                    >
                      <td className="py-3 px-3 font-mono">
                        {isTop3 ? (
                          <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            idx === 0 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                            idx === 1 ? 'bg-slate-300/20 text-slate-200 border border-slate-400/40' :
                            'bg-amber-700/20 text-amber-400 border border-amber-600/40'
                          }`}>
                            #{idx + 1}
                          </span>
                        ) : (
                          `#${idx + 1}`
                        )}
                      </td>
                      <td className="py-3 px-3 text-white font-bold">
                        {item.drug.name}
                      </td>
                      <td className="py-3 px-3 text-slate-400">
                        {item.drug.originalIndication}
                      </td>
                      <td className="py-3 px-3 font-mono text-cyan-300 font-bold">
                        {item.pKd}
                      </td>
                      <td className="py-3 px-3 font-mono text-purple-300">
                        {item.kdNanomolar}
                      </td>
                      <td className="py-3 px-3 font-mono text-emerald-300">
                        {item.deltaG}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-500 to-amber-400"
                              style={{ width: `${item.probability}%` }}
                            />
                          </div>
                          <span className="font-mono text-[11px] text-amber-300">{item.probability}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          Pass ({4 - item.lipinski.totalViolations}/4)
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Historical Repurposing Case Studies */}
      <div className="glass-panel p-6">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          Landmark Drug Repurposing Benchmark Case Studies
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REPURPOSING_CASE_STUDIES.map((study, idx) => (
            <div key={`study-${idx}`} className="glass-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-sm font-bold text-white">{study.drug}</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                    {study.year}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-2">
                  Original: <strong className="text-slate-200">{study.originalTarget}</strong>
                </p>
                <p className="text-xs text-cyan-300 font-semibold mb-2">
                  Repurposed To: <strong>{study.repurposedTarget}</strong>
                </p>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                  {study.gnnInsight}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-800 text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" /> Impact: {study.impact}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
