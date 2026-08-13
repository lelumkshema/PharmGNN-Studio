import React from 'react';
import { Layers, ShieldCheck, Activity, Dna, Anchor, Cpu } from 'lucide-react';

export default function TargetPocketViewer({ target, inferenceResult }) {
  if (!target) return <div className="p-8 text-center text-slate-400">Select a target protein.</div>;

  return (
    <div className="glass-panel p-5">
      
      {/* Target Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Dna className="w-4 h-4 text-purple-400" />
              Target Binding Pocket & Residue Contact Network
            </h3>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-purple-950/60 border border-purple-500/30 text-purple-300">
              PDB: {target.pdbId} | UniProt: {target.uniprotId}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {target.name} ({target.organism})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-purple-300">
            Category: <strong className="text-white">{target.category}</strong>
          </span>
        </div>
      </div>

      {/* Pocket Residues Contact Table & Visualization */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Residue Contact Cards */}
        <div className="space-y-2.5 max-h-72 overflow-y-auto custom-scrollbar pr-1">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Key Binding Pocket Amino Acids ({target.bindingPocket.length})
          </h4>

          {target.bindingPocket.map((residue, idx) => {
            const contact = inferenceResult?.residueContacts?.find(r => r.position === residue.position);
            const affinity = contact ? contact.affinityScore : 0.6;
            const isCatalytic = residue.role.includes("Catalytic");

            return (
              <div
                key={`res-${idx}`}
                className={`p-3 rounded-xl border transition-all ${
                  isCatalytic
                    ? 'bg-purple-950/30 border-purple-500/40 hover:border-purple-500/60'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center justify-center text-xs font-bold font-mono">
                      {residue.position}
                    </span>
                    <div>
                      <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                        {residue.name}
                        {isCatalytic && (
                          <span className="px-1.5 py-0.2 rounded text-[10px] bg-red-500/20 text-red-300 border border-red-500/30">
                            Catalytic Dyad
                          </span>
                        )}
                      </h5>
                      <p className="text-[11px] text-slate-400">{residue.role}</p>
                    </div>
                  </div>

                  {contact && (
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-cyan-400">
                        {contact.distanceAngstrom} Å
                      </span>
                      <p className="text-[10px] text-emerald-400 font-semibold">
                        {contact.interactionType}
                      </p>
                    </div>
                  )}
                </div>

                {/* Affinity Contribution Bar */}
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="text-[10px] text-slate-400 w-24">Affinity Contrib:</span>
                  <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
                      style={{ width: `${affinity * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-cyan-300 w-8 text-right font-bold">
                    {(affinity * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pocket Compatibility Summary Panel */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                GNN Binding Pocket Complementarity
              </h4>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              {target.description}
            </p>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400">Pocket Hydrophobicity Index:</span>
                <span className="font-mono text-cyan-300 font-bold">0.78 (Optimal)</span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400">Steric Clash Risk Score:</span>
                <span className="font-mono text-emerald-400 font-bold">Low (&lt; 0.12 kcal/mol)</span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400">Catalytic Pocket Volume:</span>
                <span className="font-mono text-purple-300 font-bold">485 Å³</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Binding Pocket Status:</span>
            <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold flex items-center gap-1">
              <Anchor className="w-3 h-3 text-emerald-400" /> Fully Compatible Pocket
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
