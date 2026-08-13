// Database of FDA Approved Drugs, Targets, and Graph Structural Representations
export const DRUGS_DATABASE = [
  {
    id: "imatinib",
    name: "Imatinib (Gleevec)",
    smiles: "Cc1ccc(cc1Nc2nccc(n2)c3cccnc3)NC(=O)c4ccc(cc4)CN5CCN(C)CC5",
    formula: "C29H31N7O",
    mw: 493.6,
    logP: 3.5,
    hBD: 2,
    hBA: 7,
    rotBonds: 7,
    approvalYear: 2001,
    originalIndication: "Chronic Myelogenous Leukemia (CML), GIST",
    repurposingStatus: "Approved / Phase 3",
    repurposingNotes: "Repurposed from CML to Gastrointestinal Stromal Tumors (GIST) and actively investigated for pulmonary arterial hypertension and SARS-CoV-2 entry block.",
    nodes: [
      { id: 0, label: "C1", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: -120, y: -20, z: -1.2 },
      { id: 1, label: "C2", element: "C", charge: 0, degree: 2, hybridization: "SP2", aromatic: true, x: -80, y: -40, z: -0.8 },
      { id: 2, label: "N3", element: "N", charge: 0, degree: 2, hybridization: "SP2", aromatic: true, x: -40, y: -20, z: 0.1 },
      { id: 3, label: "C4", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: 0, y: -40, z: 0.5 },
      { id: 4, label: "N5", element: "N", charge: 0, degree: 1, hybridization: "SP2", aromatic: false, x: 40, y: -20, z: 1.0 },
      { id: 5, label: "C6", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: 80, y: -40, z: 0.4 },
      { id: 6, label: "O7", element: "O", charge: 0, degree: 1, hybridization: "SP2", aromatic: false, x: 80, y: -90, z: -0.5 },
      { id: 7, label: "C8", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: 120, y: -10, z: 0.8 },
      { id: 8, label: "N9", element: "N", charge: 0, degree: 3, hybridization: "SP3", aromatic: false, x: 170, y: 15, z: 1.5 },
      { id: 9, label: "C10", element: "C", charge: 0, degree: 2, hybridization: "SP3", aromatic: false, x: 210, y: 50, z: 0.9 },
      { id: 10, label: "C11", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: -160, y: 20, z: -1.8 }
    ],
    edges: [
      { source: 0, target: 1, bondType: "AROMATIC", order: 1.5 },
      { source: 1, target: 2, bondType: "AROMATIC", order: 1.5 },
      { source: 2, target: 3, bondType: "AROMATIC", order: 1.5 },
      { source: 3, target: 4, bondType: "SINGLE", order: 1.0 },
      { source: 4, target: 5, bondType: "SINGLE", order: 1.0 },
      { source: 5, target: 6, bondType: "DOUBLE", order: 2.0 },
      { source: 5, target: 7, bondType: "SINGLE", order: 1.0 },
      { source: 7, target: 8, bondType: "SINGLE", order: 1.0 },
      { source: 8, target: 9, bondType: "SINGLE", order: 1.0 },
      { source: 0, target: 10, bondType: "SINGLE", order: 1.0 }
    ],
    pharmacophores: ["Aromatic Ring (Pyrimidine)", "Amide Linker", "Piperazine Ring", "Hydrogen Bond Donor (NH)"]
  },
  {
    id: "metformin",
    name: "Metformin (Glucophage)",
    smiles: "CN(C)C(=N)NC(=N)N",
    formula: "C4H11N5",
    mw: 129.16,
    logP: -1.4,
    hBD: 4,
    hBA: 3,
    rotBonds: 2,
    approvalYear: 1994,
    originalIndication: "Type 2 Diabetes Mellitus",
    repurposingStatus: "Phase 3 Oncology / Anti-aging",
    repurposingNotes: "Predictive GNN models highlight off-target EGFR & mTOR kinase pathway inhibition, making it a leading candidate for cancer adjuvant therapy and neuroprotection.",
    nodes: [
      { id: 0, label: "C1", element: "C", charge: 0, degree: 1, hybridization: "SP3", aromatic: false, x: -100, y: -30, z: -0.5 },
      { id: 1, label: "N2", element: "N", charge: 0, degree: 3, hybridization: "SP3", aromatic: false, x: -60, y: 0, z: 0.0 },
      { id: 2, label: "C3", element: "C", charge: 0, degree: 1, hybridization: "SP3", aromatic: false, x: -80, y: 45, z: 0.5 },
      { id: 3, label: "C4", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: false, x: -10, y: -10, z: 0.2 },
      { id: 4, label: "N5", element: "N", charge: 0, degree: 1, hybridization: "SP2", aromatic: false, x: -10, y: -60, z: -0.8 },
      { id: 5, label: "N6", element: "N", charge: 0, degree: 2, hybridization: "SP2", aromatic: false, x: 40, y: 20, z: 0.6 },
      { id: 6, label: "C7", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: false, x: 90, y: 0, z: 0.3 },
      { id: 7, label: "N8", element: "N", charge: 0, degree: 1, hybridization: "SP2", aromatic: false, x: 100, y: -50, z: -0.4 },
      { id: 8, label: "N9", element: "N", charge: 0, degree: 1, hybridization: "SP3", aromatic: false, x: 130, y: 35, z: 0.9 }
    ],
    edges: [
      { source: 0, target: 1, bondType: "SINGLE", order: 1.0 },
      { source: 1, target: 2, bondType: "SINGLE", order: 1.0 },
      { source: 1, target: 3, bondType: "SINGLE", order: 1.0 },
      { source: 3, target: 4, bondType: "DOUBLE", order: 2.0 },
      { source: 3, target: 5, bondType: "SINGLE", order: 1.0 },
      { source: 5, target: 6, bondType: "SINGLE", order: 1.0 },
      { source: 6, target: 7, bondType: "DOUBLE", order: 2.0 },
      { source: 6, target: 8, bondType: "SINGLE", order: 1.0 }
    ],
    pharmacophores: ["Biguanide Core", "Guanidino Group", "Dimethylamine Tail"]
  },
  {
    id: "remdesivir",
    name: "Remdesivir (Veklury)",
    smiles: "CCC(CC)COC(=O)C(C)NP(=O)(OCC1C(C(C(O1)(C#N)c2ccc3c(n2)ncnn3)O)O)Oc4ccccc4",
    formula: "C27H35N6O8P",
    mw: 602.6,
    logP: 1.9,
    hBD: 4,
    hBA: 11,
    rotBonds: 13,
    approvalYear: 2020,
    originalIndication: "Ebola virus (Investigational)",
    repurposingStatus: "Approved for COVID-19",
    repurposingNotes: "Discovered as an Ebola nucleotide prodrug, GNN graph representations rapidly flagged high affinity for SARS-CoV-2 RdRp and Mpro binding pockets.",
    nodes: [
      { id: 0, label: "P1", element: "P", charge: 0, degree: 4, hybridization: "SP3", aromatic: false, x: -20, y: 0, z: 0 },
      { id: 1, label: "O2", element: "O", charge: 0, degree: 1, hybridization: "SP2", aromatic: false, x: -20, y: -50, z: -1.2 },
      { id: 2, label: "N3", element: "N", charge: 0, degree: 2, hybridization: "SP3", aromatic: false, x: -70, y: 20, z: 0.8 },
      { id: 3, label: "O4", element: "O", charge: 0, degree: 2, hybridization: "SP3", aromatic: false, x: 30, y: 30, z: 0.5 },
      { id: 4, label: "C5", element: "C", charge: 0, degree: 3, hybridization: "SP3", aromatic: false, x: 80, y: 20, z: 0.2 },
      { id: 5, label: "C6", element: "C", charge: 0, degree: 3, hybridization: "SP3", aromatic: false, x: 120, y: 50, z: 0.9 },
      { id: 6, label: "N7", element: "N", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: 160, y: 20, z: 1.4 },
      { id: 7, label: "C8", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: 200, y: 40, z: 1.8 }
    ],
    edges: [
      { source: 0, target: 1, bondType: "DOUBLE", order: 2.0 },
      { source: 0, target: 2, bondType: "SINGLE", order: 1.0 },
      { source: 0, target: 3, bondType: "SINGLE", order: 1.0 },
      { source: 3, target: 4, bondType: "SINGLE", order: 1.0 },
      { source: 4, target: 5, bondType: "SINGLE", order: 1.0 },
      { source: 5, target: 6, bondType: "SINGLE", order: 1.0 },
      { source: 6, target: 7, bondType: "AROMATIC", order: 1.5 }
    ],
    pharmacophores: ["Phosphoramidate Prodrug Core", "Pyrrolotriazine Nucleobase", "Cyano-Ribose Group"]
  },
  {
    id: "sildenafil",
    name: "Sildenafil (Viagra/Revatio)",
    smiles: "CCCC1=NC(=C2C(=O)NC(=NC2=N1)C3=C(C=CC(=C3)S(=O)(=O)N4CCN(CC4)C)OCC)C",
    formula: "C22H30N6O4S",
    mw: 474.6,
    logP: 2.7,
    hBD: 1,
    hBA: 7,
    rotBonds: 7,
    approvalYear: 1998,
    originalIndication: "Angina Pectoris (failed initially)",
    repurposingStatus: "Approved for ED & PAH / Phase 2 Alzheimer's",
    repurposingNotes: "Famous landmark repurposing success. Originally synthesized for hypertension/angina, repurposed to ED, then PAH (Revatio). AI GNN models now predict microglial AChE / neuroinflammation target interaction.",
    nodes: [
      { id: 0, label: "C1", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: -60, y: -20, z: -0.4 },
      { id: 1, label: "N2", element: "N", charge: 0, degree: 2, hybridization: "SP2", aromatic: true, x: -20, y: -40, z: -0.2 },
      { id: 2, label: "C3", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: 20, y: -20, z: 0.1 },
      { id: 3, label: "O4", element: "O", charge: 0, degree: 1, hybridization: "SP2", aromatic: false, x: 40, y: -60, z: 0.0 },
      { id: 4, label: "S5", element: "S", charge: 0, degree: 4, hybridization: "SP3", aromatic: false, x: 100, y: 20, z: 0.8 },
      { id: 5, label: "N6", element: "N", charge: 0, degree: 3, hybridization: "SP3", aromatic: false, x: 150, y: 30, z: 1.2 }
    ],
    edges: [
      { source: 0, target: 1, bondType: "AROMATIC", order: 1.5 },
      { source: 1, target: 2, bondType: "AROMATIC", order: 1.5 },
      { source: 2, target: 3, bondType: "DOUBLE", order: 2.0 },
      { source: 2, target: 4, bondType: "SINGLE", order: 1.0 },
      { source: 4, target: 5, bondType: "SINGLE", order: 1.0 }
    ],
    pharmacophores: ["Pyrazolopyrimidinone Core", "Sulfonamide Group", "Piperazine Ring"]
  },
  {
    id: "sorafenib",
    name: "Sorafenib (Nexavar)",
    smiles: "CNC(=O)c1c(C)cccc1Oc2ccc(NC(=O)Nc3ccc(Cl)c(c3)C(F)(F)F)cc2",
    formula: "C21H16ClF3N4O3",
    mw: 464.8,
    logP: 3.8,
    hBD: 3,
    hBA: 4,
    rotBonds: 5,
    approvalYear: 2005,
    originalIndication: "Renal Cell Carcinoma (RCC)",
    repurposingStatus: "Approved Hepatocellular / Phase 2 Antiviral",
    repurposingNotes: "Multikinase inhibitor with polypharmacology. GNN graph embeddings reveal off-target interactions with FLT3, RET, and viral replication protein complexes.",
    nodes: [
      { id: 0, label: "C1", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: -80, y: 0, z: 0 },
      { id: 1, label: "O2", element: "O", charge: 0, degree: 2, hybridization: "SP3", aromatic: false, x: -30, y: 10, z: 0.3 },
      { id: 2, label: "C3", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: true, x: 20, y: 0, z: 0.1 },
      { id: 3, label: "N4", element: "N", charge: 0, degree: 2, hybridization: "SP2", aromatic: false, x: 60, y: 30, z: 0.6 },
      { id: 4, label: "C5", element: "C", charge: 0, degree: 3, hybridization: "SP2", aromatic: false, x: 100, y: 20, z: 0.4 },
      { id: 5, label: "Cl6", element: "Cl", charge: 0, degree: 1, hybridization: "SP3", aromatic: false, x: 160, y: 60, z: 1.1 },
      { id: 6, label: "F7", element: "F", charge: 0, degree: 1, hybridization: "SP3", aromatic: false, x: 180, y: -20, z: -0.5 }
    ],
    edges: [
      { source: 0, target: 1, bondType: "SINGLE", order: 1.0 },
      { source: 1, target: 2, bondType: "SINGLE", order: 1.0 },
      { source: 2, target: 3, bondType: "SINGLE", order: 1.0 },
      { source: 3, target: 4, bondType: "SINGLE", order: 1.0 },
      { source: 4, target: 5, bondType: "SINGLE", order: 1.0 },
      { source: 4, target: 6, bondType: "SINGLE", order: 1.0 }
    ],
    pharmacophores: ["Diaryl Urea Core", "Trifluoromethyl Phenyl", "Pyridyl Ether"]
  },
  {
    id: "memantine",
    name: "Memantine (Namenda)",
    smiles: "CC12CC3CC(C1)(CC(C3)(C2)N)C",
    formula: "C12H21N",
    mw: 179.3,
    logP: 2.1,
    hBD: 1,
    hBA: 1,
    rotBonds: 0,
    approvalYear: 2003,
    originalIndication: "Alzheimer's Disease (Moderate to Severe)",
    repurposingStatus: "Phase 2 Antiviral / Viroporin Channel Blocker",
    repurposingNotes: "Rigid cage adamantine structure acts as an uncompetitive NMDA channel blocker. GNN structural analysis demonstrated channel blocking activity against coronavirus E-protein viroporins.",
    nodes: [
      { id: 0, label: "C1", element: "C", charge: 0, degree: 4, hybridization: "SP3", aromatic: false, x: 0, y: 0, z: 0 },
      { id: 1, label: "C2", element: "C", charge: 0, degree: 3, hybridization: "SP3", aromatic: false, x: 40, y: 40, z: 30 },
      { id: 2, label: "N3", element: "N", charge: 0, degree: 1, hybridization: "SP3", aromatic: false, x: 80, y: 60, z: 50 },
      { id: 3, label: "C4", element: "C", charge: 0, degree: 4, hybridization: "SP3", aromatic: false, x: -40, y: 40, z: -30 }
    ],
    edges: [
      { source: 0, target: 1, bondType: "SINGLE", order: 1.0 },
      { source: 1, target: 2, bondType: "SINGLE", order: 1.0 },
      { source: 0, target: 3, bondType: "SINGLE", order: 1.0 }
    ],
    pharmacophores: ["Adamantane Cage", "Primary Amine", "Dimethyl Substituents"]
  }
];

// Target Protein Database
export const TARGETS_DATABASE = [
  {
    id: "sars_cov2_mpro",
    name: "SARS-CoV-2 Main Protease (Mpro / 3CLpro)",
    uniprotId: "P0DTD1",
    pdbId: "6LU7",
    category: "Virology",
    organism: "SARS-CoV-2",
    description: "Key cysteine protease essential for viral polyprotein cleavage and viral replication.",
    bindingPocket: [
      { position: 41, name: "His41", role: "Catalytic Dyad (Hydrogen Bonding)", flex: 0.15 },
      { position: 145, name: "Cys145", role: "Catalytic Dyad (Covalent/Nucleophilic)", flex: 0.10 },
      { position: 166, name: "Glu166", role: "S1 Subsite Gatekeeper", flex: 0.25 },
      { position: 140, name: "Phe140", role: "Aromatic Stacking Pocket", flex: 0.20 },
      { position: 189, name: "Gln189", role: "S2 Subsite Loop Hydrophobic Anchor", flex: 0.30 }
    ]
  },
  {
    id: "egfr_kinase",
    name: "Epidermal Growth Factor Receptor (EGFR)",
    uniprotId: "P00533",
    pdbId: "1M17",
    category: "Oncology",
    organism: "Homo sapiens",
    description: "Receptor tyrosine kinase driven in non-small cell lung cancer (NSCLC) and glioblastoma.",
    bindingPocket: [
      { position: 790, name: "Thr790", role: "Gatekeeper Residue (Resistance Site)", flex: 0.12 },
      { position: 793, name: "Met793", role: "H-Bond Hinge Region", flex: 0.18 },
      { position: 745, name: "Lys745", role: "Catalytic Lysine (ATP Phosphate Binding)", flex: 0.15 },
      { position: 855, name: "Asp855", role: "DFG Loop Motifs", flex: 0.22 }
    ]
  },
  {
    id: "ache",
    name: "Acetylcholinesterase (AChE)",
    uniprotId: "P22303",
    pdbId: "1EVE",
    category: "Neurology",
    organism: "Homo sapiens",
    description: "Enzyme degrading acetylcholine neurotransmitter; therapeutic target for Alzheimer's cognitive enhancement.",
    bindingPocket: [
      { position: 200, name: "Ser200", role: "Catalytic Triad Nucleophile", flex: 0.08 },
      { position: 330, name: "Phe330", role: "Anionic Site Aromatic Stacking", flex: 0.28 },
      { position: 279, name: "Trp279", role: "Peripheral Anionic Site (PAS)", flex: 0.35 },
      { position: 440, name: "His440", role: "Catalytic Triad Proton Acceptor", flex: 0.10 }
    ]
  },
  {
    id: "her2_kinase",
    name: "Human Epidermal Growth Factor Receptor 2 (HER2)",
    uniprotId: "P04626",
    pdbId: "3RCD",
    category: "Oncology",
    organism: "Homo sapiens",
    description: "Orphan receptor tyrosine kinase overexpressed in HER2+ breast and gastric cancers.",
    bindingPocket: [
      { position: 798, name: "Thr798", role: "Hinge Region Anchor", flex: 0.15 },
      { position: 753, name: "Lys753", role: "ATP Binding Pocket", flex: 0.14 },
      { position: 863, name: "Asp863", role: "Activation Loop DFG Motif", flex: 0.25 }
    ]
  },
  {
    id: "bace1",
    name: "Beta-Secretase 1 (BACE1)",
    uniprotId: "P56817",
    pdbId: "1FKN",
    category: "Neurology",
    organism: "Homo sapiens",
    description: "Aspartyl protease generating Amyloid-beta peptides in Alzheimer's pathogenesis.",
    bindingPocket: [
      { position: 32, name: "Asp32", role: "Catalytic Aspartate 1", flex: 0.10 },
      { position: 228, name: "Asp228", role: "Catalytic Aspartate 2", flex: 0.10 },
      { position: 73, name: "Gln73", role: "Flap Region Flexibility Loop", flex: 0.40 }
    ]
  }
];

// GNN Model Architectures Definition
export const GNN_ARCHITECTURES = [
  {
    id: "gat",
    name: "GAT (Graph Attention Network)",
    description: "Uses multi-head self-attention mechanisms to compute dynamic edge weights (α_ij) between adjacent atom nodes.",
    advantages: "High interpretability — highlights key pharmacophores and hydrogen bonding atoms directly.",
    layers: "3 GAT Layers + Multi-head Attention + Global Sum Pooling",
    complexity: "O(|V| · F + |E| · F)",
    recommendedFor: "Pharmacophore identification & binding site attention maps"
  },
  {
    id: "gcn",
    name: "GCN (Graph Convolutional Network)",
    description: "Applies spectral graph convolutions with normalized Laplacian adjacency matrix aggregation.",
    advantages: "Computationally fast, efficient baseline for molecular graph feature extraction.",
    layers: "4 GCN Layers + BatchNorm + Global Mean Pooling",
    complexity: "O(|E| · F)",
    recommendedFor: "High-throughput virtual screening of massive chemical libraries"
  },
  {
    id: "mpnn",
    name: "MPNN (Message Passing Neural Network)",
    description: "Uses explicit edge feature vectors (bond type, conjugation) in message functions combined with GRU update steps.",
    advantages: "Accurately models complex chemical bonds, formal charges, and 3D distance constraints.",
    layers: "3 MPNN Steps + Set2Set Readout + MLP Prediction Head",
    complexity: "O(|E| · F_node · F_edge)",
    recommendedFor: "High-precision binding affinity regression (pK_d, pK_i)"
  },
  {
    id: "heterognn",
    name: "HeteroGNN (Heterogeneous Multiplex Graph)",
    description: "Models Drug-Gene-Disease-Target multi-relational graphs with relational graph convolutions (RGCN).",
    advantages: "Integrates polypharmacology, tissue co-expression, and disease ontology into repurposing predictions.",
    layers: "Relational GCN + Metapath Aggregation + Dual Bipartite Attention",
    complexity: "O(∑_r |E_r| · F)",
    recommendedFor: "Systematic multi-disease Drug Repurposing & Off-target discovery"
  }
];
