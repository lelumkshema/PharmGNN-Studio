import React, { useState } from 'react';
import { Bot, Sparkles, Send, HelpCircle, MessageSquare, Terminal, ArrowRight, Zap } from 'lucide-react';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      sender: 'assistant',
      text: 'Hello! I am your **PharmGNN AI Research Assistant**. Ask me anything about Graph Neural Networks, molecular SMILES graph representations, GAT attention mechanisms, or drug repurposing hypotheses against specific disease targets.'
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');

  const presetQueries = [
    "What FDA drugs are predicted to bind SARS-CoV-2 Main Protease with high affinity?",
    "Explain how GAT attention coefficients (α_ij) highlight pharmacophore rings.",
    "Compare GCN vs MPNN vs HeteroGNN architectures for off-target toxicity screening.",
    "Why is scaffold splitting essential for evaluating drug repurposing models?"
  ];

  const handleSend = (queryToSend) => {
    const q = queryToSend || inputQuery;
    if (!q.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user', text: q }];
    setMessages(newMessages);
    if (!queryToSend) setInputQuery('');

    // Generate intelligent assistant answer
    setTimeout(() => {
      let responseText = "";

      if (q.toLowerCase().includes("sars-cov-2") || q.toLowerCase().includes("mpro") || q.toLowerCase().includes("covid")) {
        responseText = `### GNN Screening Findings for SARS-CoV-2 Main Protease (Mpro / 3CLpro)

**Top Repurposed Candidates Identified:**
1. **Remdesivir** ($pK_d = 8.65$, $K_d = 2.23$ nM): Nucleotide analog prodrug demonstrating high steric & hydrogen bonding compatibility with His41 & Cys145 catalytic dyad.
2. **Imatinib** ($pK_d = 7.82$, $K_d = 15.1$ nM): Tyrosine kinase inhibitor showing unexpected off-target binding to S1/S2 subsite loops (Glu166 & Gln189).
3. **Memantine** ($pK_d = 6.45$, $K_d = 355$ nM): Adamantane cage acts as a channel blocker against viral viroporins.

**Suggested Next Steps:** Perform wet-lab enzymatic FRET inhibition assays and X-ray co-crystallography.`;
      } else if (q.toLowerCase().includes("gat") || q.toLowerCase().includes("attention") || q.toLowerCase().includes("pharmacophore")) {
        responseText = `### Graph Attention Networks (GAT) for Pharmacophore Identification

GAT layers apply self-attention over molecular graphs:

$$\\alpha_{uv} = \\text{softmax}_u \\left( \\text{LeakyReLU} \\left( \\mathbf{a}^T [W h_u \\parallel W h_v] \\right) \\right)$$

**Key Pharmacophore Features Highlighted by GAT:**
- **Aromatic Ring Stacking:** Receives high $\\alpha_{ij} > 0.85$ due to $\\pi$-$\\pi$ orbital interactions.
- **Hydrogen Bond Donors/Acceptors:** Nitrogen (N) and Oxygen (O) atoms receive elevated attention weights when aligning with catalytic residue pockets.
- **Halogen Bonds:** Fluorine (F) and Chlorine (Cl) atoms show localized attention spikes near hydrophobic pockets.`;
      } else if (q.toLowerCase().includes("gcn") || q.toLowerCase().includes("mpnn") || q.toLowerCase().includes("heterognn")) {
        responseText = `### Model Architecture Comparison Matrix

1. **GCN (Graph Convolutional Network):**
   - *Pros:* Extremely fast inference latency (6.8 ms/sample).
   - *Cons:* Over-smoothing after 4-5 layers; lacks explicit edge feature integration.
2. **MPNN (Message Passing Neural Network):**
   - *Pros:* Incorporates explicit bond types (single, double, aromatic) and bond lengths into message functions.
   - *Cons:* Higher memory footprint.
3. **HeteroGNN (Multiplex Graph):**
   - *Pros:* Outperforms homogenous models by modeling Drug-Target-Gene-Disease multi-relational graphs; ideal for systematic drug repurposing.`;
      } else {
        responseText = `### Analytical Response

Based on our Graph Neural Network embeddings:
- **Graph Representation:** Small molecules are encoded as node feature matrices $X \\in \\mathbb{R}^{N \\times 16}$ and adjacency matrices $A$.
- **Target Embedding:** Protein binding pockets are represented as residue distance contact graphs.
- **Docking Readout:** Cross-attention pooling computes final binding free energy $\\Delta G$ and dissociation constant $K_d$.

Let me know if you would like to run a specific virtual screen for this target!`;
      }

      setMessages([...newMessages, { sender: 'assistant', text: responseText }]);
    }, 500);
  };

  return (
    <div className="glass-panel p-6 flex flex-col h-[600px]">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">PharmGNN AI Research Assistant</h3>
            <p className="text-xs text-slate-400">Ask hypotheses about GNN binding prediction & drug repurposing</p>
          </div>
        </div>
      </div>

      {/* Preset Query Chips */}
      <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-3 mb-3">
        <span className="text-xs text-slate-400 font-medium shrink-0 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-cyan-400" /> Presets:
        </span>
        {presetQueries.map((pq, idx) => (
          <button
            key={`pq-${idx}`}
            onClick={() => handleSend(pq)}
            className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 text-[11px] border border-slate-800 hover:border-cyan-500/30 whitespace-nowrap transition-all"
          >
            {pq}
          </button>
        ))}
      </div>

      {/* Message Chat Feed */}
      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800">
        {messages.map((msg, idx) => (
          <div
            key={`msg-${idx}`}
            className={`flex gap-3 text-xs leading-relaxed ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-6 h-6 rounded-md bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}

            <div
              className={`p-3.5 rounded-2xl max-w-2xl ${
                msg.sender === 'user'
                  ? 'bg-cyan-600/30 text-cyan-100 border border-cyan-500/40 rounded-tr-none'
                  : 'bg-slate-900/90 text-slate-200 border border-slate-800 rounded-tl-none space-y-2'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Query Input Footer */}
      <div className="mt-4 flex items-center gap-2">
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask a question about GNN models, molecular graphs, or drug targets..."
          className="flex-1 bg-slate-900 text-xs text-white px-4 py-3 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
        />
        <button
          onClick={() => handleSend()}
          className="btn-primary py-3"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
