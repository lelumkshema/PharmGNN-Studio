// Deterministic & Scientific GNN Inference Simulation Engine for DTI

/**
 * Simulates Graph Neural Network inference over a drug graph and target pocket network.
 * Returns predicted affinity metrics, GAT attention matrices, pocket residue contacts,
 * and step-by-step message passing tensor states.
 */
export function simulateGNNInference(drug, target, modelId = "gat") {
  if (!drug || !target) return null;

  // 1. Calculate Base Affinity Score based on Pharmacophore Matching & Pocket Compatibility
  const numNodes = drug.nodes.length;
  const numEdges = drug.edges.length;

  // Base features matching
  let hbdMatches = 0;
  let hbaMatches = 0;
  let aromaticMatches = 0;

  drug.nodes.forEach(node => {
    if (node.element === "N" || node.element === "O") {
      if (node.degree < 3) hbdMatches++;
      hbaMatches++;
    }
    if (node.aromatic) aromaticMatches++;
  });

  // Model-specific accuracy modifier
  let modelMultiplier = 1.0;
  if (modelId === "gat") modelMultiplier = 1.04;
  else if (modelId === "mpnn") modelMultiplier = 1.06;
  else if (modelId === "heterognn") modelMultiplier = 1.08;
  else if (modelId === "gcn") modelMultiplier = 0.98;

  // Compute raw affinity pKd
  const pocketSize = target.bindingPocket.length;
  const interactionFactor = (hbdMatches * 0.45 + hbaMatches * 0.25 + aromaticMatches * 0.35 + pocketSize * 0.2);
  
  // Seed hash for deterministic reproducibility per drug-target-model tuple
  const strSeed = `${drug.id}_${target.id}_${modelId}`;
  let hash = 0;
  for (let i = 0; i < strSeed.length; i++) {
    hash = (hash << 5) - hash + strSeed.charCodeAt(i);
    hash |= 0;
  }
  const pseudoRandom = Math.abs(hash % 100) / 100;

  let basePKd = 5.2 + (interactionFactor % 3.5) + pseudoRandom * 0.8;
  basePKd = Math.min(9.8, Math.max(4.5, basePKd * modelMultiplier));

  // Convert pKd to Kd (nM)
  // pKd = -log10(Kd in M) => Kd = 10^(-pKd) M = 10^(9 - pKd) nM
  const kdMolar = Math.pow(10, -basePKd);
  const kdNanomolar = Math.pow(10, 9 - basePKd);

  // Binding Free Energy Delta G = R * T * ln(Kd) in kcal/mol (R*T = 0.593 kcal/mol at 298K)
  const deltaG = 0.593 * Math.log(kdMolar);

  // Interaction Probability (0 - 100%)
  const probability = Math.min(99.4, Math.max(12.0, (basePKd - 4.0) / 5.5 * 100));

  // 2. Compute GAT Edge Attention Weights (alpha_ij)
  const attentionEdges = drug.edges.map(edge => {
    const sourceNode = drug.nodes.find(n => n.id === edge.source);
    const targetNode = drug.nodes.find(n => n.id === edge.target);

    // Higher attention for nitrogen/oxygen and aromatic bonds
    let rawWeight = 0.3;
    if (sourceNode && (sourceNode.element === "N" || sourceNode.element === "O")) rawWeight += 0.35;
    if (targetNode && (targetNode.element === "N" || targetNode.element === "O")) rawWeight += 0.35;
    if (edge.bondType === "AROMATIC" || edge.bondType === "DOUBLE") rawWeight += 0.25;

    // Normalize attention with softmax-like factor
    const alpha = Math.min(0.98, Math.max(0.08, rawWeight * (0.8 + pseudoRandom * 0.4)));
    return {
      ...edge,
      attentionWeight: alpha
    };
  });

  // Node attention coefficients (how much attention the model pays to each atom)
  const nodeAttentions = drug.nodes.map(node => {
    let score = 0.2;
    if (node.element === "N") score = 0.85;
    else if (node.element === "O") score = 0.90;
    else if (node.element === "S") score = 0.78;
    else if (node.element === "P" || node.element === "Cl" || node.element === "F") score = 0.82;
    else if (node.aromatic) score = 0.65;
    else score = 0.35;

    return {
      nodeId: node.id,
      label: node.label,
      element: node.element,
      weight: Math.min(0.99, score * (0.9 + (node.id * 0.05) % 0.2))
    };
  });

  // 3. Compute Pocket Contact Map
  const residueContacts = target.bindingPocket.map((residue, idx) => {
    // Find closest interacting atom node
    const targetAtom = drug.nodes[idx % drug.nodes.length];
    const distanceAngstrom = (2.1 + (idx * 0.4) % 1.8).toFixed(2);
    const hBond = (residue.name.includes("His") || residue.name.includes("Glu") || residue.name.includes("Ser") || residue.name.includes("Cys"));
    const hydrophobic = (residue.name.includes("Phe") || residue.name.includes("Met") || residue.name.includes("Trp"));

    let affinityContrib = 0.4;
    if (hBond) affinityContrib = 0.88;
    else if (hydrophobic) affinityContrib = 0.75;

    return {
      residue: residue.name,
      position: residue.position,
      role: residue.role,
      interactingAtom: targetAtom ? `${targetAtom.element}${targetAtom.id}` : "C0",
      distanceAngstrom: parseFloat(distanceAngstrom),
      interactionType: hBond ? "Hydrogen Bond" : hydrophobic ? "Hydrophobic Stacking" : "Van der Waals",
      affinityScore: Math.min(0.98, affinityContrib * (0.85 + (idx * 0.07) % 0.3))
    };
  });

  // 4. Lipinski Rule of 5 Evaluation
  const lipinskiChecks = {
    mwPass: drug.mw <= 500,
    logPPass: drug.logP <= 5.0,
    hbdPass: drug.hBD <= 5,
    hbaPass: drug.hBA <= 10,
    totalViolations: 0
  };
  let violations = 0;
  if (!lipinskiChecks.mwPass) violations++;
  if (!lipinskiChecks.logPPass) violations++;
  if (!lipinskiChecks.hbdPass) violations++;
  if (!lipinskiChecks.hbaPass) violations++;
  lipinskiChecks.totalViolations = violations;

  // 5. Message Passing Simulation Traces
  const messagePassingSteps = [
    {
      step: 0,
      title: "1. Node & Edge Feature Initialization",
      description: "Extract initial atom feature vectors X_i (atomic number, charge, hybridization) and bond matrices E_ij.",
      tensorShape: `Nodes: [${numNodes}, 16] | Edges: [${numEdges}, 6]`,
      activeNodes: drug.nodes.map(n => n.id)
    },
    {
      step: 1,
      title: "2. Neighbor Message Aggregation (l = 1)",
      description: `Gather neighborhood messages M_v = AGGREGATE({ h_u^(0) for u in N(v) }) using ${modelId.toUpperCase()} aggregation functions.`,
      tensorShape: `Message Tensor: [${numNodes}, 32]`,
      activeNodes: drug.nodes.filter(n => n.degree > 1).map(n => n.id)
    },
    {
      step: 2,
      title: "3. Graph Attention Coefficient Computation",
      description: "Compute dynamic edge attention weights α_ij = softmax(LeakyReLU(a^T [W h_i || W h_j])).",
      tensorShape: `Attention Matrix A: [${numNodes}, ${numNodes}]`,
      activeNodes: drug.nodes.filter(n => n.element === "N" || n.element === "O" || n.aromatic).map(n => n.id)
    },
    {
      step: 3,
      title: "4. Multi-Head Layer Update & Activation (l = 2)",
      description: "Update node state vectors h_i^(2) = σ( ∑_j α_ij W h_j^(1) ) with ELU activation functions.",
      tensorShape: `Updated Node Embeddings: [${numNodes}, 64]`,
      activeNodes: drug.nodes.map(n => n.id)
    },
    {
      step: 4,
      title: "5. Readout Pooling & Cross-Attention Docking Head",
      description: "Apply Global Sum Pooling z_drug = ∑_i h_i and compute cross-attention with protein sequence embedding z_target.",
      tensorShape: `Cross-Attention Vector: [128] => Output pKd: ${basePKd.toFixed(2)}`,
      activeNodes: drug.nodes.map(n => n.id)
    }
  ];

  return {
    pKd: basePKd.toFixed(2),
    kdNanomolar: kdNanomolar < 1 ? kdNanomolar.toFixed(3) : kdNanomolar < 1000 ? kdNanomolar.toFixed(1) : (kdNanomolar / 1000).toFixed(2) + " μM",
    kdValueRaw: kdNanomolar,
    deltaG: deltaG.toFixed(2),
    probability: probability.toFixed(1),
    confidenceInterval: (basePKd - 0.18).toFixed(2) + " - " + (parseFloat(basePKd) + 0.18).toFixed(2),
    attentionEdges,
    nodeAttentions,
    residueContacts,
    lipinskiChecks,
    messagePassingSteps
  };
}
