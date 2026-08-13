import React from 'react';
import { Network, Activity, Cpu, Search, BarChart3, Bot, Sparkles, Layers } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, selectedModel, setSelectedModel }) {
  const navItems = [
    { id: 'inference', label: 'Inference Studio', icon: Activity, badge: 'Live AI' },
    { id: 'graphViewer', label: 'Molecular Graph', icon: Network },
    { id: 'messagePassing', label: 'GNN Explainer', icon: Cpu, badge: 'Math' },
    { id: 'repurposing', label: 'Repurposing Screen', icon: Search },
    { id: 'benchmarks', label: 'Benchmarks', icon: BarChart3 },
    { id: 'assistant', label: 'AI Assistant', icon: Bot }
  ];

  return (
    <header className="sticky top-0 z-50 glass-header px-4 lg:px-8 py-3 mb-8 shadow-2xl shadow-cyan-950/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/30 pulse-glow">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Network className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
                PharmGNN <span className="gradient-text text-xs font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 shadow-inner">Studio</span>
              </h1>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">
              Graph Neural Networks for Drug–Target Interaction & Drug Repurposing
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex items-center gap-2 overflow-x-auto custom-scrollbar w-full md:w-auto pb-1 md:pb-0">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/25 via-blue-500/25 to-purple-500/25 text-cyan-300 border border-cyan-500/50 shadow-lg shadow-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.2 rounded-full text-[9px] font-extrabold bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 uppercase tracking-wider">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Top Controls / Architecture Selector */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs shadow-inner">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400 font-medium">Model:</span>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="bg-transparent text-cyan-300 font-bold focus:outline-none cursor-pointer"
            >
              <option value="gat" className="bg-slate-900 text-white">GAT (Graph Attention)</option>
              <option value="mpnn" className="bg-slate-900 text-white">MPNN (Message Passing)</option>
              <option value="heterognn" className="bg-slate-900 text-white">HeteroGNN (Multiplex)</option>
              <option value="gcn" className="bg-slate-900 text-white">GCN (Graph Conv)</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold shadow-sm shadow-emerald-500/10">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>DAVIS Benchmark</span>
          </div>
        </div>

      </div>
    </header>
  );
}
