import React, { useState } from 'react';
import { Network, Zap, Info, Eye, RotateCw, Sparkles, Layers, Sliders, CheckCircle2 } from 'lucide-react';

export default function MolecularGraphViewer({ drug, inferenceResult, selectedModel }) {
  const [viewMode, setViewMode] = useState('2d'); // '2d' or '3d'
  const [showAttention, setShowAttention] = useState(true);
  const [selectedAtom, setSelectedAtom] = useState(null);
  const [rotationAngle, setRotationAngle] = useState(0);

  if (!drug) return <div className="p-8 text-center text-slate-400">Select a drug molecule to render graph.</div>;

  const atomColorMap = {
    C: '#94a3b8',
    N: '#3b82f6',
    O: '#ef4444',
    S: '#eab308',
    P: '#a855f7',
    Cl: '#10b981',
    F: '#34d399'
  };

  const getAtomAttentionWeight = (atomId) => {
    if (!inferenceResult || !inferenceResult.nodeAttentions) return 0.5;
    const att = inferenceResult.nodeAttentions.find(a => a.nodeId === atomId);
    return att ? att.weight : 0.5;
  };

  return (
    <div className="glass-panel p-5 relative overflow-hidden">
      
      {/* Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Network className="w-4 h-4 text-cyan-400" />
              Molecular Graph Representation & Attention Map
            </h3>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
              {drug.nodes.length} Nodes | {drug.edges.length} Edges
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            SMILES: <span className="font-mono text-cyan-400">{drug.smiles}</span>
          </p>
        </div>

        {/* View Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAttention(!showAttention)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              showAttention
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm shadow-amber-500/20'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>GAT Attention Heatmap</span>
          </button>

          <div className="flex items-center bg-slate-900/80 p-0.5 rounded-lg border border-slate-800 text-xs">
            <button
              onClick={() => setViewMode('2d')}
              className={`px-3 py-1 rounded-md font-semibold transition-all ${
                viewMode === '2d' ? 'bg-cyan-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              2D Graph
            </button>
            <button
              onClick={() => setViewMode('3d')}
              className={`px-3 py-1 rounded-md font-semibold transition-all ${
                viewMode === '3d' ? 'bg-cyan-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              3D Conformer
            </button>
          </div>
        </div>
      </div>

      {/* Main Canvas / SVG Area */}
      <div className="relative w-full h-80 bg-slate-950/80 rounded-xl border border-slate-800/80 flex items-center justify-center overflow-hidden">
        
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />

        {viewMode === '2d' ? (
          <svg className="w-full h-full" viewBox="-250 -140 500 280">
            <defs>
              <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <filter id="glow-amber" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Edges / Bonds */}
            {drug.edges.map((edge, idx) => {
              const sourceNode = drug.nodes.find(n => n.id === edge.source);
              const targetNode = drug.nodes.find(n => n.id === edge.target);
              if (!sourceNode || !targetNode) return null;

              const attEdge = inferenceResult?.attentionEdges?.find(e => e.source === edge.source && e.target === edge.target);
              const alpha = attEdge ? attEdge.attentionWeight : 0.4;
              const strokeColor = showAttention
                ? `rgba(245, 158, 11, ${Math.max(0.35, alpha)})`
                : 'rgba(148, 163, 184, 0.4)';
              const strokeWidth = showAttention ? 2 + alpha * 3 : 2;

              return (
                <g key={`edge-${idx}`}>
                  <line
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeDasharray={edge.bondType === 'AROMATIC' ? '4 3' : 'none'}
                    filter={showAttention && alpha > 0.6 ? 'url(#glow-amber)' : 'none'}
                  />
                  {/* Attention Weight Label */}
                  {showAttention && (
                    <text
                      x={(sourceNode.x + targetNode.x) / 2}
                      y={(sourceNode.y + targetNode.y) / 2 - 4}
                      fill="#f59e0b"
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                      className="font-mono pointer-events-none"
                    >
                      α={alpha.toFixed(2)}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Nodes / Atoms */}
            {drug.nodes.map((node) => {
              const color = atomColorMap[node.element] || '#cbd5e1';
              const attentionWeight = getAtomAttentionWeight(node.id);
              const isSelected = selectedAtom?.id === node.id;

              const radius = 14 + (showAttention ? attentionWeight * 8 : 0);

              return (
                <g
                  key={`node-${node.id}`}
                  onClick={() => setSelectedAtom(node)}
                  className="cursor-pointer transition-transform duration-300 hover:scale-125"
                >
                  {/* Glow Ring for High Attention or Selected */}
                  {(showAttention && attentionWeight > 0.7) && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={radius + 6}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                      opacity="0.6"
                      className="animate-attention"
                    />
                  )}

                  {isSelected && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={radius + 8}
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                      strokeDasharray="4 2"
                    />
                  )}

                  {/* Main Atom Circle */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius}
                    fill={color}
                    stroke={isSelected ? '#38bdf8' : '#0f172a'}
                    strokeWidth="2.5"
                    className="shadow-lg"
                  />

                  {/* Atom Label */}
                  <text
                    x={node.x}
                    y={node.y + 4}
                    fill="#0f172a"
                    fontSize="11"
                    fontWeight="800"
                    textAnchor="middle"
                    className="font-mono select-none pointer-events-none"
                  >
                    {node.element}
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          /* 3D Conformer Projection Simulation */
          <div className="w-full h-full relative flex items-center justify-center">
            <button
              onClick={() => setRotationAngle((r) => r + 45)}
              className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-slate-900/90 text-cyan-300 text-xs font-semibold flex items-center gap-1 border border-slate-700 hover:bg-slate-800"
            >
              <RotateCw className="w-3.5 h-3.5" />
              Rotate 3D ({rotationAngle}°)
            </button>

            <svg className="w-full h-full" viewBox="-250 -140 500 280">
              <g style={{ transform: `rotate(${rotationAngle}deg)`, transformOrigin: 'center center', transition: 'transform 0.5s ease' }}>
                {drug.nodes.map((node) => {
                  const rad = (rotationAngle * Math.PI) / 180;
                  const x3d = node.x * Math.cos(rad) - (node.z || 0) * 40 * Math.sin(rad);
                  const y3d = node.y;
                  const depthScale = 0.8 + 0.4 * Math.sin(rad + node.id);

                  return (
                    <circle
                      key={`3d-${node.id}`}
                      cx={x3d}
                      cy={y3d}
                      r={16 * depthScale}
                      fill={atomColorMap[node.element] || '#cbd5e1'}
                      stroke="#0f172a"
                      strokeWidth="2"
                    />
                  );
                })}
              </g>
            </svg>
          </div>
        )}

        {/* Floating Attention Legend */}
        {showAttention && (
          <div className="absolute bottom-3 left-3 bg-slate-900/90 border border-slate-800 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-3 text-xs">
            <span className="text-slate-400 font-medium">GAT Attention (α_ij):</span>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-slate-500"></span>
              <span className="text-slate-400 text-[11px]">Low (0.1)</span>
            </div>
            <div className="w-12 h-1.5 rounded-full bg-gradient-to-r from-slate-600 via-cyan-500 to-amber-500"></div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 pulse-glow"></span>
              <span className="text-amber-400 text-[11px] font-bold">High Pharmacophore (0.9)</span>
            </div>
          </div>
        )}
      </div>

      {/* Atom Node Feature Vector Inspector */}
      {selectedAtom && (
        <div className="mt-4 p-3.5 bg-slate-900/90 border border-cyan-500/30 rounded-xl flex flex-wrap items-center justify-between gap-4 animate-fadeIn">
          <div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Node Feature Vector X_{selectedAtom.id} [{selectedAtom.element}]
              </h4>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Hybridization: <span className="text-cyan-300 font-mono">{selectedAtom.hybridization}</span> | Degree: <span className="text-cyan-300 font-mono">{selectedAtom.degree}</span> | Aromatic: <span className="text-cyan-300 font-mono">{selectedAtom.aromatic ? 'Yes' : 'No'}</span> | Charge: <span className="text-cyan-300 font-mono">{selectedAtom.charge}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 font-semibold">
              Attention Weight: {getAtomAttentionWeight(selectedAtom.id).toFixed(3)}
            </span>
            <button
              onClick={() => setSelectedAtom(null)}
              className="text-xs text-slate-400 hover:text-white px-2 py-1"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
