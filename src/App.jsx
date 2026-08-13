import React, { useState } from 'react';
import Navbar from './components/Navbar';
import GNNInferenceStudio from './components/GNNInferenceStudio';
import MolecularGraphViewer from './components/MolecularGraphViewer';
import MessagePassingExplorer from './components/MessagePassingExplorer';
import RepurposingScreenSuite from './components/RepurposingScreenSuite';
import BenchmarkAnalytics from './components/BenchmarkAnalytics';
import AIAssistant from './components/AIAssistant';
import { DRUGS_DATABASE, TARGETS_DATABASE } from './data/drugsAndTargets';
import { simulateGNNInference } from './utils/gnnEngine';
import { Sparkles, Network, Dna, Cpu, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('inference');
  const [selectedModel, setSelectedModel] = useState('gat');

  const defaultDrug = DRUGS_DATABASE[0];
  const defaultTarget = TARGETS_DATABASE[0];
  const defaultInference = simulateGNNInference(defaultDrug, defaultTarget, selectedModel);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      
      <div>
        {/* Navigation Header */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          selectedModel={selectedModel}
          setSelectedModel={setSelectedModel}
        />

        {/* Main Content Workspace */}
        <main className="max-w-7xl mx-auto px-4 lg:px-8 pb-12">
          
          {activeTab === 'inference' && (
            <GNNInferenceStudio
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
            />
          )}

          {activeTab === 'graphViewer' && (
            <div className="space-y-6">
              <MolecularGraphViewer
                drug={defaultDrug}
                inferenceResult={defaultInference}
                selectedModel={selectedModel}
              />
            </div>
          )}

          {activeTab === 'messagePassing' && (
            <MessagePassingExplorer
              inferenceResult={defaultInference}
              selectedModel={selectedModel}
            />
          )}

          {activeTab === 'repurposing' && (
            <RepurposingScreenSuite
              selectedModel={selectedModel}
            />
          )}

          {activeTab === 'benchmarks' && (
            <BenchmarkAnalytics />
          )}

          {activeTab === 'assistant' && (
            <AIAssistant />
          )}

        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 px-4 lg:px-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Network className="w-4 h-4 text-cyan-400" />
            <span className="font-semibold text-white">PharmGNN Studio</span>
            <span>&mdash; Graph Neural Networks for Drug–Target Interaction & Drug Repurposing</span>
          </div>

          <div className="flex items-center gap-4 text-slate-500 font-mono text-[11px]">
            <span>FDA Candidates: <strong className="text-slate-300">10+</strong></span>
            <span>Targets: <strong className="text-slate-300">5 PDBs</strong></span>
            <span>Architectures: <strong className="text-cyan-400">GCN / GAT / MPNN / HeteroGNN</strong></span>
          </div>
        </div>
      </footer>

    </div>
  );
}
