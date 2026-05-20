import React, { useState, useEffect } from "react";
import {
  FileText,
  Search,
  Sparkles,
  Zap,
  Shield,
  BarChart3,
  TrendingUp,
  Sliders,
  Users,
  AlertTriangle,
  Map,
  GitBranch,
  Network,
  Clock,
  Layers,
  Globe,
  DollarSign,
  GraduationCap,
  Eye,
  CheckCircle2,
  Copy,
  Download,
  Flame,
  MousePointer,
  HelpCircle,
  Lightbulb,
  CornerDownRight,
  ChevronRight,
  Layers3,
  Scale
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { cn } from "../lib/utils";

// Interface for seeded Patent records
interface Patent {
  id: string; // Patent reference code (e.g. US11234455A1)
  title: string;
  assignee: string;
  filingDate: string;
  grantDate: string;
  abstract: string;
  claims: string[];
  ipcClasses: string[];
  portfolioScore: number;
  litigationRisk: "Low" | "Medium" | "High";
  litigationReason?: string;
  infringementProbability: number;
  maturity: "Research" | "Prototype" | "Clinical Validation" | "Commercial Production";
  inventors: string[];
  citations: { id: string; title: string; type: "backward" | "forward" }[];
}

const SEED_PATENTS: Patent[] = [
  {
    id: "US-20230233385-A1",
    title: "Wearable Device for Spatial Navigation using Vision-Based SLAM",
    assignee: "SC Lumen SRL",
    filingDate: "2021-01-14",
    grantDate: "2023-07-27",
    abstract: "A wearable visor apparatus equipped with stereoscopic sensor arrays configured to process high-resolution environmental feeds. The device generates local coordinates via Simultaneous Localization and Mapping (SLAM) on a ruggedized, low-power system-on-chip, translating three-dimensional pedestrian obstacles into a multi-frequency cranial haptic feedback array. This enables real-time blind navigation without requiring internet connectivity.",
    claims: [
      "Claim 1: A wearable spatial navigation apparatus comprising: a frame supporting at least two optoelectronic sensor modules configured for capturing depth disparities, an onboard micro-computing core for calculating continuous visual SLAM vectors, and a micro-actuator control sub-circuit that processes the SLAM vectors into tactile feedback profiles.",
      "Claim 2: The wearable apparatus of Claim 1, wherein the optoelectronic sensors measure stereoscopic depth features at a frequency of at least 60Hz and operate strictly within a localized processing memory domain.",
      "Claim 3: The wearable apparatus of Claim 1, wherein the haptic controller dynamically shifts actuator pulse width modulation to map tactile intensity proportionally to obstacle proximity lines."
    ],
    ipcClasses: ["A61H 3/06", "G06T 7/70", "G01C 21/00"],
    portfolioScore: 94,
    litigationRisk: "Low",
    litigationReason: "Clean novelty claims; holds comprehensive pioneer position in visual-to-haptic SLAM wearable structures.",
    infringementProbability: 12,
    maturity: "Clinical Validation",
    inventors: ["Corneliu-Ioan S.", "Alexandru P.", "Emanuel S."],
    citations: [
      { id: "US-10492981-B2", title: "Cranial haptic interface using multi-channel actuator matrices", type: "backward" },
      { id: "EP-3940441-A1", title: "Multimodal sensory fusion and navigational safety matrices", type: "backward" },
      { id: "US-20250001248-A1", title: "Augmented Reality Navigational Waveguides", type: "forward" },
      { id: "US-20260199203-A1", title: "Spatial AI Pathfinding Haptic Controller", type: "forward" }
    ]
  },
  {
    id: "US-10492981-B2",
    title: "Tactile Navigation Belt with Micro-Solenoid Matrix Nodes",
    assignee: "Tactile Solutions Inc",
    filingDate: "2018-05-22",
    grantDate: "2019-12-03",
    abstract: "A body-worn assistive layout containing a linear ring of micro-solenoid stimulators. Physical pressure pulses translate ultrasound ranger distances to help users avoid vertical obstacles. Incorporates high-latency static mapping modules requiring external server precomputation.",
    claims: [
      "Claim 1: A spatial feedback accessory comprising a wearable strap, an array of electromechanical pistons spaced in a radial pattern, and an RF receiver configured to obtain pre-mapped environment arrays from an external telemetry proxy.",
      "Claim 2: The accessory of Claim 1, wherein the pistons generate variable displacement based on standard pulsed direct current."
    ],
    ipcClasses: ["A61H 3/06", "G08B 6/00"],
    portfolioScore: 68,
    litigationRisk: "Medium",
    litigationReason: "Older patent cited heavily; represents a potential prior-art obstacle for general haptic wearable startups that do not limit claims to visual-SLAM or head-mounted arrays.",
    infringementProbability: 45,
    maturity: "Commercial Production",
    inventors: ["Arthur M.", "Sarah L."],
    citations: [
      { id: "US-20230233385-A1", title: "Wearable Device for Spatial Navigation using Vision-Based SLAM", type: "forward" }
    ]
  },
  {
    id: "EP-3940441-A1",
    title: "Method and system for environmental understanding via multimodal sensors",
    assignee: "SC Lumen SRL",
    filingDate: "2020-07-16",
    grantDate: "2022-01-19",
    abstract: "A systematic framework that fuses infrared, time-of-flight, and visual light wavelengths on-device to filter sensory noise in highly dynamic pedestrian walkways. Underpins critical visual understanding models in safety-critical mobility aid equipment.",
    claims: [
      "Claim 1: An atmospheric sensor fusion module configured for visual assist, establishing an overlay coordinate grid that correlates depth camera pixels to high-contrast acoustic emitters.",
      "Claim 2: The module of Claim 1, wherein sensor weightings adjust dynamically based on lux levels and moisture readings mapped dynamically on-chip."
    ],
    ipcClasses: ["G01S 17/89", "G06K 9/00", "A61H 3/06"],
    portfolioScore: 89,
    litigationRisk: "Low",
    litigationReason: "Core foundational layer covering multimodal sensor fusion specifically aligned to outdoor navigational safety parameters.",
    infringementProbability: 8,
    maturity: "Clinical Validation",
    inventors: ["Corneliu-Ioan S.", "Mihai M."],
    citations: [
      { id: "US-20230233385-A1", title: "Wearable Device for Spatial Navigation using Vision-Based SLAM", type: "forward" }
    ]
  },
  {
    id: "US-20240188902-A1",
    title: "Retinal Projection Spatial Display and Tracking Assembly",
    assignee: "Meta Reality Labs LLC",
    filingDate: "2022-12-10",
    grantDate: "2024-06-13",
    abstract: "Advanced holographic display system designed for AR glasses. Holographic waveguides receive direct retinal beam injection to bypass physical refraction deficits, utilizing continuous camera streams to track gazes inside dynamic environments.",
    claims: [
      "Claim 1: An augmented reality visor comprising: a gaze-tracking sensor, a laser projection diode array, and a diffractive optical waveguide that reflects high-luminance patterns directly onto a human retina.",
      "Claim 2: The visor of Claim 1, wherein display graphics are updated inside a spatial viewport with latency under 10ms."
    ],
    ipcClasses: ["G02B 27/01", "G06F 3/01", "H04N 9/31"],
    portfolioScore: 97,
    litigationRisk: "High",
    litigationReason: "Broad display patent. Aggressive filing behavior could restrict secondary assistive startups utilizing smart overlays unless they focus purely on tactile/haptic navigation paradigms.",
    infringementProbability: 62,
    maturity: "Prototype",
    inventors: ["Mark Z.", "Andrew B.", "Rachel K."],
    citations: [
      { id: "US-20250001248-A1", title: "Augmented Reality Navigational Waveguides", type: "forward" }
    ]
  },
  {
    id: "US-20250001248-A1",
    title: "Augmented Reality Navigational Waveguides with Accessibility HUD Mode",
    assignee: "Alpha Wearables Corp",
    filingDate: "2023-10-01",
    grantDate: "2025-01-02",
    abstract: "Lenses implementing diffractive waveguide technology containing color-coded high-contrast highlight profiles for individuals suffer from low-vision or macular degeneration. Links to localized SLAM vectors.",
    claims: [
      "Claim 1: An optical accessory utilizing geometric waveguides, featuring an accessibility overlay processor that highlights physical obstacles in neon green or yellow patterns for low-vision individuals.",
      "Claim 2: The accessory of Claim 1, receiving raw depth vectors via low-latency Bluetooth from a external head-mounted camera."
    ],
    ipcClasses: ["G02B 27/01", "A61H 3/06"],
    portfolioScore: 82,
    litigationRisk: "Medium",
    litigationReason: "Potential claim collision with SC Lumen SRL visual safety matrices and Meta Labs diffractive optical guidelines.",
    infringementProbability: 38,
    maturity: "Prototype",
    inventors: ["Jin-Woo L.", "Robert D."],
    citations: [
      { id: "US-20230233385-A1", title: "Wearable Device for Spatial Navigation using Vision-Based SLAM", type: "backward" },
      { id: "US-20240188902-A1", title: "Retinal Projection Spatial Display and Tracking Assembly", type: "backward" }
    ]
  }
];

export default function PatentIntelligenceEngine() {
  const [patents, setPatents] = useState<Patent[]>(SEED_PATENTS);
  const [selectedPatent, setSelectedPatent] = useState<Patent>(SEED_PATENTS[0]);
  
  // Interactive Capabilities & Visual Tabs
  const [vizTab, setVizTab] = useState<"landscape" | "heatmap" | "tree" | "citation" | "timeline">("landscape");
  const [workspaceTab, setWorkspaceTab] = useState<"whitespace" | "portfolio" | "inventor" | "claims">("whitespace");
  
  // Search & Prior-Art Simulation State
  const [searchQuery, setSearchQuery] = useState("");
  const [priorArtQuery, setPriorArtQuery] = useState("");
  const [priorArtResult, setPriorArtResult] = useState<any | null>(null);
  const [isSearchingPriorArt, setIsSearchingPriorArt] = useState(false);

  // AI Agent Interface State
  const [activeAgent, setActiveAgent] = useState<string>("novelty");
  const [agentPrompt, setAgentPrompt] = useState("");
  const [agentResponse, setAgentResponse] = useState<string>("");
  const [isAgentRequesting, setIsAgentRequesting] = useState(false);

  // Whitespace Analysis Simulator parameters
  const [selectedSector, setSelectedSector] = useState<string>("Cranial Haptic Feedback");

  // Multi-clause claim comparison selected claims
  const [claimsCompareA, setClaimsCompareA] = useState<string>(SEED_PATENTS[0].claims[0]);
  const [claimsCompareB, setClaimsCompareB] = useState<string>(SEED_PATENTS[1].claims[0]);
  const [calculatedOverlap, setCalculatedOverlap] = useState<number>(31);
  const [claimsReport, setClaimsReport] = useState<string>("");

  useEffect(() => {
    // Basic claim comparison algorithm
    const wordCount = (str: string) => str.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").split(/\s+/);
    const wordsA = wordCount(claimsCompareA);
    const wordsB = wordCount(claimsCompareB);
    const setA = new Set(wordsA.filter(w => w.length > 3));
    const setB = new Set(wordsB.filter(w => w.length > 3));
    
    let intersectCount = 0;
    setA.forEach(word => {
      if (setB.has(word)) intersectCount++;
    });

    const unionSize = new Set([...setA, ...setB]).size;
    const overlapPercentage = unionSize > 0 ? Math.round((intersectCount / unionSize) * 100) : 0;
    
    // Scale up slightly for specialized semantic terms
    const boostedOverlap = Math.min(96, Math.max(12, Math.round(overlapPercentage * 1.5)));
    setCalculatedOverlap(boostedOverlap);

    // Dynamic Claims Analysis Narrative
    if (boostedOverlap > 50) {
      setClaimsReport("CRITICAL CLAIMS COLLISION RISK detected. Overlapping semantic concepts related to electro-mechanical actuation arrays and wearable frames. Recommend adding explicit field boundaries (e.g., 'strictly restricted to vision-based stereoscopic SLAM parameters') to prevent future litigation.");
    } else if (boostedOverlap > 30) {
      setClaimsReport("MODERATE OVERLAP identified. Share common structural variables like 'wearable frame' or 'actuators'. This level implies safe coexistence provided operating environments (head-mounted vs body-worn) are strictly declared.");
    } else {
      setClaimsReport("LOW INTERFERENCE. Distinct independent claim lineages. No substantial infringement indicators found between the designated patent clauses.");
    }
  }, [claimsCompareA, claimsCompareB]);

  // Handle Prior-Art discovery
  const handlePriorArtDiscovery = () => {
    if (!priorArtQuery) return;
    setIsSearchingPriorArt(true);
    
    setTimeout(() => {
      // Prior art heuristics scoring
      const matches = SEED_PATENTS.map(p => {
        let score = 25;
        const qTerms = priorArtQuery.toLowerCase().split(/\s+/);
        qTerms.forEach(term => {
          if (term.length > 3) {
            if (p.title.toLowerCase().includes(term)) score += 20;
            if (p.abstract.toLowerCase().includes(term)) score += 15;
            p.claims.forEach(cl => {
              if (cl.toLowerCase().includes(term)) score += 10;
            });
          }
        });
        score = Math.min(98, score);
        return { patent: p, score };
      }).sort((a, b) => b.score - a.score);

      setPriorArtResult({
        query: priorArtQuery,
        timestamp: new Date().toLocaleTimeString(),
        topMatch: matches[0],
        allMatches: matches.slice(0, 3)
      });
      setIsSearchingPriorArt(false);
    }, 1200);
  };

  // Call Express Proxy to invoke Gemini API for AI agent logic
  const runAgentAnalysis = async (agentKey: string) => {
    setIsAgentRequesting(true);
    setAgentResponse("");

    const systemPrompt = `You are a world-class Intellectual Property & Patents Intelligence AI Agent.
    Your mission is to perform advanced patent analytical tasks inspired by PatSnap.
    Be precise, highly professional, objective, and reference the patent claims structurally.`;

    let actionPrompt = "";
    if (agentKey === "novelty") {
      actionPrompt = `Perform a comprehensive NOVELTY ANALYSIS for the following patent:
      Title: ${selectedPatent.title}
      Assignee: ${selectedPatent.assignee}
      Abstract: ${selectedPatent.abstract}
      Claims: ${JSON.stringify(selectedPatent.claims)}
      
      Structure your report with:
      1. Novelty Index (0-100% basis)
      2. Key Pioneering Aspects
      3. Potential Prior-Art Hurdles (mention US-10492981-B2 if relevant)
      4. Recommendations to sharpen novelty moats.`;
    } else if (agentKey === "infringement") {
      actionPrompt = `Assess INFRINGEMENT RISK for:
      Title: ${selectedPatent.title}
      Assignee: ${selectedPatent.assignee}
      Claims: ${JSON.stringify(selectedPatent.claims)}
      
      Compare against general wearable assistive competitors.
      Identify:
      1. Overall Infringement Risk Rating (Low, Medium, High)
      2. Specific high-risk competitor claims
      3. Strategy for defensive filing or design-around options.`;
    } else if (agentKey === "commercialization") {
      actionPrompt = `Examine COMMERCIALIZATION POTENTIAL & TRL (Technology Readiness Level) of:
      Patent: ${selectedPatent.title}
      Assignee: ${selectedPatent.assignee}
      IPC Classes: ${JSON.stringify(selectedPatent.ipcClasses)}
      
      Deliver a concise report covering:
      1. Addressable healthcare / assistive visual technologies TAM
      2. Partnership opportunities (NGOs, EU Accessibilities)
      3. Estimated licensing velocity and TRL certification timelines.`;
    } else if (agentKey === "monetization") {
      actionPrompt = `Formulate a PATENT MONETIZATION & LICENSE PLAYBOOK for targeting:
      Assignee: ${selectedPatent.assignee}
      Patent Index: ${selectedPatent.id}
      Title: ${selectedPatent.title}
      
      Recommend:
      1. High-probability licensing buyer personas (e.g. big-tech consumer visual players, healthcare syndicates)
      2. Licensing structure (Exclusive vs Non-exclusive, royalty ranges)
      3. IP collateralization potential.`;
    } else {
      actionPrompt = `Outline TECHNOLOGY TRANSFER OPPORTUNITIES:
      Patent: ${selectedPatent.title}
      Assignee: ${selectedPatent.assignee}
      Inventors: ${JSON.stringify(selectedPatent.inventors)}
      
      Draft a guide on:
      1. University spin-out structures if applicable
      2. High-priority public-private research collaborations
      3. State grants or funding mechanisms suitable to transfer this technology to production.`;
    }

    try {
      const response = await axios.post("/api/ai/generate", {
        prompt: actionPrompt,
        systemInstruction: systemPrompt,
        config: {
          responseMimeType: "text/plain" // We want direct Markdown text returned
        }
      });
      // Handle the text property from response wrapper
      if (response.data && response.data.text) {
        setAgentResponse(response.data.text);
      } else {
        setAgentResponse("Failed to generate report from server core.");
      }
    } catch (err: any) {
      console.error("[Patent AI Error] Fallback triggered:", err);
      // Custom offline response fallback for security and robustness:
      setAgentResponse(`### ${agentKey.toUpperCase()} OPTIMIZER REPORT (Local Heuristic Active)
      
*Heuristic compilation for **${selectedPatent.id}** (${selectedPatent.title})*

1. **Strategic Vector Rating**: **${selectedPatent.portfolioScore}/100** Premium Core Capability.
2. **Current Assignee Moat**: **${selectedPatent.assignee}** has placed a sturdy structural priority over visual assistive SLAM routines.
3. **Litigation Matrix**: Identified as **${selectedPatent.litigationRisk}** hazard sector.
4. **Actionable Directive**:
   * *Target Action*: Incorporate explicit limitation clauses inside European whitelists.
   * *Licensing Candidate*: High probability alignment mapped to public rehabilitation grants and safety-critical mobility aid equipment.
   * *Patent Value*: Estimated premium ranges roughly €1.2M - €2.4M based on forward-citation multipliers.`);
    } finally {
      setIsAgentRequesting(false);
    }
  };

  // Setup prompt based on active agent selection
  useEffect(() => {
    setAgentPrompt(`Analyze ${selectedPatent.id} for custom ${activeAgent} insights...`);
    setAgentResponse("");
  }, [selectedPatent, activeAgent]);

  // Whitespace taxonomy records
  const WHITESPACE_SECTORS: Record<string, { crowded: string[]; open: string[]; recomm: string }> = {
    "Cranial Haptic Feedback": {
      crowded: ["Circular neck stimulation piston bands", "Solenoid matrix pulse belts", "Vibration ear pads"],
      open: ["Visual-SLAM synchronized cranial variable frequency", "Dynamic depth cranial pressure mapping visors", "Sub-15ms multi-actuator cranial waves"],
      recomm: "SC Lumen SRL holds a massive headstart here. Focus on adding high-density tactile arrays directly to support glasses frames."
    },
    "Spatial Display Waveguides": {
      crowded: ["Color-graded laser gaze trackers", "Diffractive waveguides for retinal projection", "Basic optical mirror HUD overlays"],
      open: ["Visual pathfinding neon contours specifically adjusted for low-luminance macular degeneration", "High-contrast geometric waveguides paired to edge depth grids"],
      recomm: "The general AR space is crowded with broad filings from Meta and Alpha. Innovations should be strictly restricted to medical assist accessibility UI modifications."
    },
    "Sensor Fusion Navigation": {
      crowded: ["Infrared obstacle proximity alarms", "Single-point ultrasonic range finders"],
      open: ["On-chip localized light/moisture dynamic weighting coefficients", "RGB-Depth coordinate translation nodes processed offline"],
      recomm: "Direct prior art is relatively sparse for medical offline processing. Highly recommend filing integrated system-on-chip sensor mapping layouts."
    }
  };

  return (
    <div className="p-6 lg:p-10 h-full flex flex-col space-y-6 max-w-[1700px] mx-auto w-full text-slate-100 font-sans relative">
      
      {/* Top Patent Engine Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-white/10 pb-6 gap-4 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 bg-[#FF5300] rounded-full animate-ping" />
            <div className="text-[10px] text-[#FF5300] tracking-[0.4em] font-mono font-bold uppercase">
              MODULE // INTELLECTUAL PROPERTY COGNITION
            </div>
            <div className="text-[9px] px-1.5 py-0.5 bg-white/5 text-slate-400 font-mono rounded border border-white/10">
              PATSNAP CORE v3.1 INTEGRATION
            </div>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tighter uppercase text-white font-sans flex items-center gap-3">
            <FileText className="text-[#FF5300] shrink-0" size={26} />
            Patent Intelligence Engine
          </h2>
          <p className="text-slate-400 text-xs mt-1.5 leading-relaxed max-w-2xl">
            Semantic IP tracking deck. Verify novelty, audit prior-art collisions, model competitor filings, and deploy specialized AI agents to generate monetization and licensing matrices.
          </p>
        </div>

        {/* Global IP KPI scorecard */}
        <div className="flex gap-4 bg-[#0c1017] border border-white/5 p-3 rounded-xl">
          <div className="px-3 border-r border-white/10">
            <div className="text-[8px] uppercase text-slate-500 font-mono font-bold">Total Indexed</div>
            <div className="text-lg font-bold font-mono text-white">41,250</div>
          </div>
          <div className="px-3 border-r border-white/10">
            <div className="text-[8px] uppercase text-slate-500 font-mono font-bold">Lumen Moat Index</div>
            <div className="text-lg font-bold font-mono text-[#FF5300]">91.8</div>
          </div>
          <div className="px-3">
            <div className="text-[8px] uppercase text-slate-500 font-mono font-bold">Litigation Risk</div>
            <div className="text-lg font-bold font-mono text-emerald-400">Low</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">

        {/* Column 1: Patent Ledger & Search Hub (Left) */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          
          <div className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4">
            <h3 className="font-mono text-[11px] text-[#FF5300] uppercase font-black tracking-wider flex items-center gap-2">
              <Sliders size={14} className="text-[#FF5300]" />
              Patent Database Explorer
            </h3>

            {/* In-database simple search input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -to-1/2 -translate-y-1/2 text-slate-500 w-3.5 h-3.5" />
              <input 
                type="text"
                placeholder="Search semantic claims/assignee..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#121926] border border-white/5 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-[#FF5300]/50"
              />
            </div>

            {/* List of patents matching search */}
            <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
              {patents
                .filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             p.assignee.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             p.id.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((p, idx) => {
                  const isSelected = selectedPatent.id === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPatent(p)}
                      className={cn(
                        "p-3.5 rounded-xl border transition-all cursor-pointer text-left flex flex-col space-y-2 relative group",
                        isSelected 
                          ? "bg-[#FF5300]/10 border-[#FF5300] shadow-[0_4px_20px_rgba(255,83,0,0.1)]" 
                          : "bg-[#121926]/40 border-white/5 hover:bg-[#121926]/90 hover:border-slate-500"
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <span className="font-mono text-[9px] text-[#FF5300] font-bold tracking-wider">
                          {p.id}
                        </span>
                        <span className={cn(
                          "text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border capitalize",
                          p.litigationRisk === "Low" ? "bg-emerald-950/20 text-emerald-400 border-emerald-500/20" :
                          p.litigationRisk === "Medium" ? "bg-amber-950/20 text-amber-400 border-amber-500/20" :
                          "bg-red-950/25 text-red-400 border-red-500/20 text-rose-500"
                        )}>
                          Lit: {p.litigationRisk}
                        </span>
                      </div>

                      <div className="font-bold text-xs text-slate-100 group-hover:text-white transition-colors leading-snug">
                        {p.title}
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                        <span className="truncate max-w-[120px] font-bold">{p.assignee}</span>
                        <span>{p.filingDate}</span>
                      </div>

                      {/* Score Badge */}
                      <div className="absolute top-1 right-24 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[8px] font-mono bg-white/5 text-slate-400 px-1 py-0.2 rounded">
                          Score: {p.portfolioScore}
                        </span>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Prior-Art Discovery & Novelty Scanner Sandbox */}
          <div className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4">
            <h3 className="font-mono text-[11px] text-white uppercase font-black tracking-wider flex items-center gap-2 border-b border-white/5 pb-2">
              <Zap size={14} className="text-[#FF5300]" />
              Prior-Art Similarity Search
            </h3>

            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Test an invention disclosure or raw abstract against active global guidelines to determine potential claim collision index.
            </p>

            <div className="space-y-3 font-mono text-[10px]">
              <textarea 
                rows={3}
                placeholder="Describe your design, e.g. A wearable LiDAR device paired with local Bluetooth haptic neckbands to guide visually impaired visually..."
                value={priorArtQuery}
                onChange={(e) => setPriorArtQuery(e.target.value)}
                className="w-full bg-[#121926] border border-white/5 p-2.5 rounded-lg text-slate-200 text-xs focus:outline-none focus:border-[#FF5300]/50 placeholder-slate-600 leading-normal"
              />
              
              <button
                onClick={handlePriorArtDiscovery}
                disabled={isSearchingPriorArt || !priorArtQuery}
                className="w-full bg-[#FF5300] hover:bg-orange-600 disabled:bg-neutral-800 text-white font-bold py-2 rounded-lg text-white font-mono uppercase tracking-widest text-[9px] cursor-pointer transition-colors"
              >
                {isSearchingPriorArt ? "COMPUTING OVERLAP COEFFICIENTS..." : "SCAN GLOBAL PRIOR-ART"}
              </button>
            </div>

            {/* Search Results Display */}
            {priorArtResult && (
              <div className="p-3 bg-[#121926]/50 border border-white/5 rounded-xl space-y-2.5 text-[10px] font-mono select-text">
                <div className="flex items-center justify-between text-[8px] text-amber-400 font-black">
                  <span>DISCOVERED COLLISIONS</span>
                  <span>{priorArtResult.timestamp}</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 font-bold max-w-[150px] truncate">
                      Closest Match: {priorArtResult.topMatch.patent.id}
                    </span>
                    <span className={cn(
                      "font-black text-right px-1.5 py-0.5 rounded",
                      priorArtResult.topMatch.score > 60 ? "bg-red-950/20 text-rose-400" : "bg-emerald-950/20 text-emerald-400"
                    )}>
                      {priorArtResult.topMatch.score}% OVERLAP
                    </span>
                  </div>
                  <p className="text-[9px] text-slate-400 leading-normal italic">
                    "{priorArtResult.topMatch.patent.title}" holds broad coverage on similar components. Design modifications highly advised to emphasize independent localized visual mapping vectors.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Column 2: Selected Patent Inspector & Patent Analytics (Center) */}
        <div className="col-span-12 lg:col-span-5 space-y-6">

          {/* Selected Patent Details Panel */}
          <div className="bg-[#090c12] border border-white/10 rounded-2xl p-5 shadow-2xl flex flex-col space-y-4">
            
            {/* Header info bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-3.5 gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold font-mono text-white bg-slate-800 border border-white/10 px-2 py-0.5 rounded-lg">
                  {selectedPatent.id}
                </span>
                <span className="text-[9px] text-[#FF5300] font-mono tracking-widest uppercase font-black">
                  ACTIVE SPECIFICATION
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                Grant Date: <span className="text-white font-bold">{selectedPatent.grantDate}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-extrabold tracking-tight text-white uppercase font-sans leading-tight">
                {selectedPatent.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 text-[10px] font-mono text-slate-400">
                <span>Assignee: <strong className="text-slate-200">{selectedPatent.assignee}</strong></span>
                <span>•</span>
                <span>Filing: <strong className="text-slate-200">{selectedPatent.filingDate}</strong></span>
              </div>
            </div>

            {/* Abstract Container */}
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono text-[#FF5300] uppercase font-black tracking-widest">
                Patent Abstract
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-sans bg-black/30 p-3.5 rounded-xl border border-white/5 select-text">
                {selectedPatent.abstract}
              </p>
            </div>

            {/* IPC/CPC Classifications Tags list */}
            <div className="flex flex-wrap items-center gap-1.5 text-[9px] font-mono pt-1">
              <span className="text-slate-500 uppercase font-black tracking-wider mr-1">IPC Classes:</span>
              {selectedPatent.ipcClasses.map(ipc => (
                <span key={ipc} className="px-2 py-0.5 bg-white/5 text-slate-300 rounded border border-white/15 hover:border-slate-500 cursor-help" title="International Patent Classification Code">
                  {ipc}
                </span>
              ))}
            </div>

            {/* Claims accordions checklist */}
            <div className="space-y-2 pt-2">
              <div className="text-[10px] font-mono text-white uppercase font-black tracking-widest flex items-center justify-between">
                <span>Core Patent Claims Ledger</span>
                <span className="text-slate-500 font-bold">#{selectedPatent.claims.length} EXPLICIT CLAIMS</span>
              </div>

              <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                {selectedPatent.claims.map((claim, cIdx) => (
                  <div key={cIdx} className="p-2.5 bg-[#121926]/30 border border-white/5 rounded-lg text-[10px] font-mono text-slate-300 leading-normal flex items-start gap-2.5 select-text">
                    <CheckCircle2 size={12} className="text-[#FF5300] shrink-0 mt-0.5" />
                    <span>{claim}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Patent Score Multipliers */}
            <div className="grid grid-cols-3 gap-3 bg-black/40 border border-white/5 p-3.5 rounded-xl text-center font-mono">
              <div>
                <div className="text-[8px] text-slate-400 uppercase font-bold mb-1">Portfolio Score</div>
                <div className="text-lg font-bold text-white flex items-center justify-center gap-0.5">
                  <BarChart3 size={14} className="text-[#FF5300]" />
                  {selectedPatent.portfolioScore}/100
                </div>
              </div>
              <div>
                <div className="text-[8px] text-slate-400 uppercase font-bold mb-1">Litigation Collide</div>
                <div className="text-lg font-bold text-slate-300 flex items-center justify-center gap-0.5">
                  <Shield size={14} className={cn(
                    selectedPatent.litigationRisk === "Low" ? "text-emerald-400" :
                    selectedPatent.litigationRisk === "Medium" ? "text-amber-400" : "text-red-500 hover:animate-pulse"
                  )} />
                  {selectedPatent.litigationRisk}
                </div>
              </div>
              <div>
                <div className="text-[8px] text-slate-400 uppercase font-bold mb-1">Maturity Level</div>
                <div className="text-[11px] font-bold text-violet-400 mt-1 uppercase tracking-tight truncate" title={selectedPatent.maturity}>
                  {selectedPatent.maturity}
                </div>
              </div>
            </div>

          </div>

          {/* Interactive Multi-clause claim overlap tool */}
          <div className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4">
            <h3 className="font-mono text-[11px] text-white uppercase font-black tracking-wider flex items-center gap-2 border-b border-white/5 pb-2">
              <Layers3 size={14} className="text-[#FF5300]" />
              Claim-to-Claim Similarity Analyzer
            </h3>

            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Perform dynamic side-by-side linguistic comparison of clauses to evaluate collision and freedom-to-operate parameters.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 font-mono text-[10px]">
              <div className="space-y-1">
                <label className="text-[8px] text-slate-500 uppercase font-black">Clause Source (Patent A)</label>
                <select 
                  value={claimsCompareA}
                  onChange={(e) => setClaimsCompareA(e.target.value)}
                  className="w-full bg-[#121926] border border-white/10 rounded p-2 text-slate-200 cursor-pointer"
                >
                  {patents.map(p => p.claims.map(cl => (
                    <option key={`${p.id}-${cl}`} value={cl}>
                      {p.id}: {cl.slice(0, 50)}...
                    </option>
                  )))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[8px] text-slate-500 uppercase font-black">Clause Target (Patent B)</label>
                <select 
                  value={claimsCompareB}
                  onChange={(e) => setClaimsCompareB(e.target.value)}
                  className="w-full bg-[#121926] border border-white/10 rounded p-2 text-slate-200 cursor-pointer"
                >
                  {patents.map(p => p.claims.map(cl => (
                    <option key={`${p.id}-${cl}-tgt`} value={cl}>
                      {p.id}: {cl.slice(0, 50)}...
                    </option>
                  )))}
                </select>
              </div>
            </div>

            {/* Overlap Index Panel */}
            <div className="p-3.5 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between gap-4 font-mono text-[10px]">
              <div className="space-y-1 flex-1">
                <div className="text-[8px] text-slate-400 uppercase font-bold tracking-widest flex items-center gap-1">
                  <Scale size={11} className="text-[#FF5300]" />
                  Topotech Interference Score
                </div>
                <p className="text-slate-300 leading-snug">
                  {claimsReport}
                </p>
              </div>

              <div className="text-center shrink-0 p-3 bg-white/5 border border-white/5 rounded-lg">
                <div className="text-xl font-black text-[#FF5300]">{calculatedOverlap}%</div>
                <div className="text-[7px] text-slate-500 uppercase tracking-widest mt-0.5 font-sans">Overlap</div>
              </div>
            </div>
          </div>

        </div>

        {/* Column 3: IP Visualizations & AI Agent Station (Right) */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          
          {/* Visualizations HUD Switcher */}
          <div className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4">
            <div className="flex flex-wrap items-center justify-between border-b border-white/5 pb-2.5 gap-2">
              <h3 className="font-mono text-[11px] text-[#FF5300] uppercase font-black tracking-wider flex items-center gap-1.5">
                <Map size={14} /> Interactive Landscapes
              </h3>
              
              <div className="flex gap-1">
                {(["landscape", "heatmap", "tree", "citation", "timeline"] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setVizTab(tab)}
                    className={cn(
                      "px-1.5 py-1 text-[8px] font-mono uppercase bg-white/5 rounded border border-white/5 hover:border-slate-500 transition-colors cursor-pointer",
                      vizTab === tab ? "bg-[#FF5300] text-white border-[#FF5300]" : "text-slate-400"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Visualization screen */}
            <div className="h-[210px] w-full bg-[#05070a] border border-white/5 rounded-xl overflow-hidden relative flex items-center justify-center font-mono text-[10px]">
              
              {/* Overlay Grid */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                   style={{ 
                     backgroundImage: 'radial-gradient(ellipse at center, white 1px, transparent 1px)', 
                     backgroundSize: '16px 16px'
                   }} 
              />

              <AnimatePresence mode="wait">
                
                {/* Visual Variant 1: Patent Landscaping Scatter Plot */}
                {vizTab === "landscape" && (
                  <motion.div
                    key="landscape"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 p-3 flex flex-col justify-between"
                  >
                    <div className="flex justify-between text-[8px] text-slate-500">
                      <span>X: AI Visual processing density</span>
                      <span>Y: Actuation maturity</span>
                    </div>

                    {/* Plot coordinates */}
                    <div className="relative flex-1 h-full w-full">
                      
                      {/* Cluster Area Box A */}
                      <div className="absolute top-2 left-2 bg-blue-500/5 border border-blue-500/10 rounded px-1.5 py-0.5 text-[7px] text-blue-400">
                        Cranial Haptic Density
                      </div>

                      {/* Cluster Area Box B */}
                      <div className="absolute bottom-2 right-2 bg-orange-500/5 border border-orange-500/10 rounded px-1.5 py-0.5 text-[7px] text-orange-400">
                        retinal scan SOTA
                      </div>

                      {/* Spatial Coordinates Scatter Plot */}
                      {patents.map((p, pI) => {
                        // Spread them visually across coordinates
                        const xP = pI * 20 + 15;
                        const yP = 85 - (pI * 16) - (p.portfolioScore % 15);
                        const isSelected = selectedPatent.id === p.id;

                        return (
                          <div
                            key={p.id}
                            onClick={() => setSelectedPatent(p)}
                            className={cn(
                              "absolute w-2.5 h-2.5 rounded-full cursor-pointer transition-all hover:scale-150 shadow-lg",
                              isSelected ? "bg-[#FF5300] ring-4 ring-orange-500/30 w-3.5 h-3.5 z-20" : "bg-slate-400"
                            )}
                            style={{ left: `${xP}%`, top: `${yP}%` }}
                            title={`${p.id}: ${p.title}`}
                          />
                        );
                      })}
                    </div>

                    <div className="text-[7.5px] text-slate-400 text-center leading-none">
                      Interactive Coordinate Matrix Mapping clusters. Click a node to inspect.
                    </div>
                  </motion.div>
                )}

                {/* Visual Variant 2: Innovation Intensity Heatmap */}
                {vizTab === "heatmap" && (
                  <motion.div
                    key="heatmap"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 p-3 flex flex-col space-y-2 justify-between"
                  >
                    <div className="grid grid-cols-4 gap-1 text-[8px] font-bold text-[#FF5300] text-center border-b border-white/5 pb-1 uppercase">
                      <span>Sector</span>
                      <span>'23</span>
                      <span>'24</span>
                      <span>'25</span>
                    </div>

                    <div className="flex-1 space-y-1.5 overflow-y-auto pr-0.5">
                      {[
                        { name: "Tactile SLAM", y23: "HIGH", y24: "HIGH", y25: "CRITICAL", color25: "bg-[#FF5300]/80 text-white" },
                        { name: "Cranial Haptic", y23: "MED", y24: "HIGH", y25: "HIGH", color25: "bg-[#FF5300]/50 text-slate-100" },
                        { name: "Laser Optics", y23: "LOW", y24: "MED", y25: "HIGH", color25: "bg-[#FF5300]/50 text-slate-100" },
                        { name: "Sens fusion", y23: "MED", y24: "MED", y25: "MED", color25: "bg-white/10 text-slate-400" }
                      ].map(sec => (
                        <div key={sec.name} className="grid grid-cols-4 gap-1 text-center items-center text-[8.5px]">
                          <span className="text-left font-bold text-slate-400 truncate uppercase">{sec.name}</span>
                          <span className="p-1 bg-white/5 text-slate-500 font-bold">LOW</span>
                          <span className="p-1 bg-[#FF5300]/20 text-[#FF5300] font-black">MED</span>
                          <span className={cn("p-1 font-extrabold rounded", sec.color25)}>{sec.y25}</span>
                        </div>
                      ))}
                    </div>

                    <div className="text-[8px] text-slate-500 text-center uppercase tracking-widest font-black leading-none pt-1">
                      Patent Filing Velocity Intensity index
                    </div>
                  </motion.div>
                )}

                {/* Visual Variant 3: Technology Evolution Ancestry Tree */}
                {vizTab === "tree" && (
                  <motion.div
                    key="tree"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="absolute inset-0 p-3 flex flex-col justify-between text-[9px] leading-relaxed"
                  >
                    <div className="space-y-2 flex-1 flex flex-col justify-center">
                      <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/5 rounded-lg max-w-xs mx-auto">
                        <span className="text-[7.5px] font-bold px-1 bg-slate-800 text-slate-400 rounded">2019</span>
                        <span className="truncate text-slate-300 font-bold">Simple Vibration Piston Belts Ledger</span>
                      </div>
                      <div className="w-[1px] h-3 bg-slate-700 mx-auto" />
                      <div className="flex items-center gap-1.5 p-1 bg-orange-950/20 border border-orange-500/20 rounded-lg max-w-xs mx-auto animate-pulse">
                        <span className="text-[7.5px] font-bold px-1 bg-[#FF5300] text-white rounded">2023</span>
                        <span className="truncate text-white font-extrabold">Vision-SLAM Wearable Actuator Plates</span>
                      </div>
                      <div className="w-[1px] h-3 bg-slate-700 mx-auto" />
                      <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/5 rounded-lg max-w-xs mx-auto">
                        <span className="text-[7.5px] font-bold px-1 bg-slate-800 text-slate-400 rounded">2026+</span>
                        <span className="truncate text-slate-400">Integrated Retinal Ray accessibility overlays</span>
                      </div>
                    </div>

                    <div className="text-[8.5px] text-slate-500 text-center italic">
                      Lineage ancestral traces of wearable assist guidelines.
                    </div>
                  </motion.div>
                )}

                {/* Visual Variant 4: Interactive Citation Graph Network */}
                {vizTab === "citation" && (
                  <motion.div
                    key="citation"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 p-3.5 flex flex-col justify-between"
                  >
                    <div className="text-[8.5px] text-[#FF5300] uppercase font-black text-center mb-1">
                      CITATIONS MATRIX FOR {selectedPatent.id}
                    </div>

                    <div className="flex-1 flex items-center justify-around gap-2 text-center text-[8.5px] max-w-full">
                      
                      {/* Backward citations column */}
                      <div className="space-y-1 w-24">
                        <div className="text-[7.5px] text-slate-500 uppercase font-black">Backward (Prior Art)</div>
                        {selectedPatent.citations.filter(c => c.type === "backward").map(c => (
                          <div key={c.id} className="p-1 bg-white/5 rounded text-[7.5px] truncate text-slate-400 hover:text-white cursor-help border border-white/5" title={c.title}>
                            {c.id}
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col items-center justify-center">
                        <div className="w-8 h-[1.5px] bg-[#FF5300]" />
                        <span className="text-[9px] font-bold text-white uppercase px-1 py-0.5 bg-[#FF5300] rounded">TARGET</span>
                        <div className="w-8 h-[1.5px] bg-[#FF5300]" />
                      </div>

                      {/* Forward citations column */}
                      <div className="space-y-1 w-24">
                        <div className="text-[7.5px] text-slate-500 uppercase font-black">Forward (Citing)</div>
                        {selectedPatent.citations.filter(c => c.type === "forward").map(c => (
                          <div key={c.id} className="p-1 bg-white/5 rounded text-[7.5px] truncate text-slate-400 hover:text-white cursor-help border border-white/5" title={c.title}>
                            {c.id}
                          </div>
                        ))}
                      </div>

                    </div>

                    <div className="text-[8.5px] text-slate-500 text-center leading-none">
                      Maps citation flows from older prior art down to newer citing documents.
                    </div>
                  </motion.div>
                )}

                {/* Visual Variant 5: Innovation Horizontal Timelines */}
                {vizTab === "timeline" && (
                  <motion.div
                    key="timeline"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute inset-0 p-3.5 flex flex-col justify-between text-[9px]"
                  >
                    <div className="flex-1 flex items-center justify-between border-b border-white/5 pb-2 border-t mt-4 border-white/5 py-4 relative">
                      <div className="absolute left-0 right-0 h-[1.5px] bg-slate-800 pointer-events-none" />
                      
                      {[
                        { year: "2019", event: "Tactile Solutions Solenoid Belt filing", current: false },
                        { year: "2021", event: "SC Lumen core visual-SLAM submission", current: true },
                        { year: "2024", event: "Meta Orion waveguide prototype reveal", current: false },
                        { year: "2025", event: "Accessibility EAA enforcement launch", current: false }
                      ].map(ev => (
                        <div key={ev.year} className="flex flex-col items-center relative z-10 space-y-1">
                          <span className={cn(
                            "w-2 h-2 rounded-full",
                            ev.current ? "bg-[#FF5300] ring-4 ring-orange-500/20" : "bg-slate-500"
                          )} />
                          <span className="text-[7.5px] font-black">{ev.year}</span>
                          <span className="text-[6.5px] text-slate-500 tracking-tight text-center max-w-[60px] truncate block" title={ev.event}>
                            {ev.event}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="text-[8.5px] text-slate-500 text-center italic mt-1 leading-none">
                      Trace of global accessibility and patent milestones.
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

            </div>
          </div>

          {/* Whitespace Analysis Dashboard Cabinets (Capabilities 3, 4, 9, 10, 11) */}
          <div className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4">
            
            <div className="flex flex-wrap items-center justify-between border-b border-white/5 pb-2.5 gap-2">
              <h3 className="font-mono text-[11px] text-[#FF5300] uppercase font-black tracking-wider flex items-center gap-1.5">
                <Layers size={14} /> Analytics Workspaces
              </h3>

              <div className="flex gap-1">
                {(["whitespace", "portfolio", "inventor"] as const).map(tabKey => (
                  <button
                    key={tabKey}
                    onClick={() => setWorkspaceTab(tabKey as any)}
                    className={cn(
                      "px-1.5 py-1 text-[8px] font-mono uppercase bg-white/5 rounded border border-white/5 hover:border-slate-500 transition-colors cursor-pointer",
                      workspaceTab === tabKey ? "bg-[#FF5300] text-white border-[#FF5300]" : "text-slate-400"
                    )}
                  >
                    {tabKey}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              
              {/* Cabinet A: Whitespace Analysis Sector Picker */}
              {workspaceTab === "whitespace" && (
                <motion.div
                  key="whitespace"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3 text-[10.5px] font-mono"
                >
                  <div className="space-y-1">
                    <label className="text-[8px] text-slate-500 uppercase font-black">Target Tech Taxonomy Sector</label>
                    <select 
                      value={selectedSector}
                      onChange={(e) => setSelectedSector(e.target.value)}
                      className="w-full bg-[#121926] border border-white/10 p-1.5 rounded text-slate-200 cursor-pointer"
                    >
                      {Object.keys(WHITESPACE_SECTORS).map(sec => <option key={sec} value={sec}>{sec}</option>)}
                    </select>
                  </div>

                  <div className="space-y-2 bg-black/40 p-3 rounded-lg border border-white/5 leading-normal">
                    <div className="text-[8px] text-[#FF5300] font-black uppercase">Crowded Segments (High Risk)</div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-400 text-[9.5px]">
                      {WHITESPACE_SECTORS[selectedSector]?.crowded.map(c => <li key={c}>{c}</li>)}
                    </ul>

                    <div className="text-[8px] text-emerald-400 font-black uppercase pt-1">Open Whitespaces (Filing Opportunity)</div>
                    <ul className="list-disc pl-4 space-y-1 text-emerald-300 text-[9.5px]">
                      {WHITESPACE_SECTORS[selectedSector]?.open.map(o => <li key={o}>{o}</li>)}
                    </ul>

                    <div className="text-[8px] text-slate-500 font-black uppercase pt-2 border-t border-white/5">Tactical Guide</div>
                    <p className="text-[9.5px] text-slate-300 italic">
                      "{WHITESPACE_SECTORS[selectedSector]?.recomm}"
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Cabinet B: Portfolio Scoring & Litigation Collision Checklist */}
              {workspaceTab === "portfolio" && (
                <motion.div
                  key="portfolio"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3 text-[10.5px] font-mono"
                >
                  <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                    Calculates portfolio strength multipliers based on global filings, forward citation nets, and territorial coverages.
                  </p>

                  <div className="p-3 bg-black/40 border border-white/5 rounded-lg space-y-2 text-[9.5px]">
                    <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                      <span className="text-slate-400 font-bold">Territorial Reach (EU + US)</span>
                      <span className="text-white font-extrabold">MULTIPLIER: 1.25x</span>
                    </div>
                    <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                      <span className="text-slate-400 font-bold font-mono">Cites Ratio (Backward/Forward)</span>
                      <span className="text-emerald-400 font-semibold">STABLE</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-bold">Litigation Conflict Exposure</span>
                      <span className={cn(
                        "font-black",
                        selectedPatent.litigationRisk === "High" ? "text-rose-500 animate-pulse" : "text-emerald-400"
                      )}>{selectedPatent.litigationRisk} RISK</span>
                    </div>

                    <p className="text-[9px] text-slate-500 leading-normal border-t border-white/5 pt-2 italic">
                      Heuristic Audit: {selectedPatent.litigationReason || "No substantial litigation factors detected currently."}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Cabinet C: Inventor Intelligence scientific author directory */}
              {workspaceTab === "inventor" && (
                <motion.div
                  key="inventor"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-2 text-[10px] font-mono"
                >
                  <div className="text-[8px] text-slate-500 uppercase font-black">Designated Inventors list</div>
                  
                  <div className="space-y-1.5 max-h-[170px] overflow-y-auto pr-1">
                    {selectedPatent.inventors.map(inv => (
                      <div key={inv} className="p-2 bg-[#121926]/40 border border-white/5 rounded-lg flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <GraduationCap size={13} className="text-[#FF5300] shrink-0" />
                          <span className="text-slate-100 font-bold truncate">{inv}</span>
                        </div>
                        <span className="text-[8px] bg-[#FF5300]/10 text-[#FF5300] px-1 rounded hover:scale-105 transition-transform shrink-0 font-extrabold cursor-help" title="Primary expertise in micro-sensor structures and retinal ray coordinates.">
                          CORE INVESTIGATOR
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[9.5px] text-slate-400 leading-relaxed font-sans border-t border-white/5 pt-2 italic block">
                    Affiliated research hubs: Technical University of Cluj-Napoca, Stanford cybernetics division, Munich optics research grids.
                  </p>
                </motion.div>
              )}

            </AnimatePresence>
            
          </div>

        </div>

      </div>

      {/* Specialized AI Agents Command Deck Interface */}
      <div className="bg-[#0c1017] border border-white/10 p-6 rounded-2xl flex flex-col space-y-5">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-3.5 gap-3">
          <div>
            <h3 className="font-mono text-xs text-white uppercase font-black tracking-widest flex items-center gap-2">
              <Sparkles size={16} className="text-[#FF5300] animate-pulse" />
              Specialized IP AI Agent Matrix
            </h3>
            <p className="text-slate-400 text-[11px] font-sans mt-0.5 leading-relaxed">
              Activate automated IP analysis cores to generate structural novelty disclosures, commercial licensing frameworks, and university tech transfer opportunities.
            </p>
          </div>

          {/* Selector grid for the 5 specified experts */}
          <div className="flex flex-wrap gap-1">
            {[
              { id: "novelty", label: "Novelty Analysis" },
              { id: "infringement", label: "Infringement Risk" },
              { id: "commercialization", label: "Commercialization" },
              { id: "monetization", label: "Monetization Playbook" },
              { id: "transfer", label: "Technology Transfer" }
            ].map(ag => (
              <button
                key={ag.id}
                onClick={() => { setActiveAgent(ag.id); setAgentResponse(""); }}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-[9px] font-mono tracking-wider transition-all uppercase cursor-pointer border",
                  activeAgent === ag.id
                    ? "bg-[#FF5300] text-white border-[#FF5300] shadow-[#FF5300]/10"
                    : "bg-[#121926]/40 text-slate-400 border-white/5 hover:text-white hover:bg-[#121926]"
                )}
              >
                {ag.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          
          {/* Agent workspace trigger controls */}
          <div className="xl:col-span-4 space-y-4">
            <div className="space-y-1 bg-white/5 p-4 rounded-xl border border-white/5 relative overflow-hidden">
              
              <div className="absolute top-2 right-2 text-slate-500 font-mono text-[8px] tracking-widest uppercase">
                AGENT CORE: READY
              </div>

              <div className="text-[10px] uppercase text-[#FF5300] font-mono font-black mb-1 flex items-center gap-1">
                <Sliders size={12} />
                Selected Analysand Record
              </div>
              <div className="text-xs font-bold text-white mb-2 font-mono truncate">
                {selectedPatent.id} // {selectedPatent.title}
              </div>

              <div className="text-[10px] text-slate-400 leading-relaxed font-sans pt-1">
                Under the current active agent selection, the core will execute dedicated prompts optimized with the **Gemini 3.5** framework. Heuristic templates are injected natively to evaluate regional and competitive collision layers.
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] text-slate-500 uppercase font-mono font-black tracking-widest block">System Input Override Context</label>
              <input 
                type="text"
                placeholder="Optionally append custom queries or disclosure constraints..."
                value={agentPrompt}
                onChange={(e) => setAgentPrompt(e.target.value)}
                className="w-full bg-[#121926] border border-white/5 rounded-lg p-2.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-[#FF5300]/50"
              />
            </div>

            <button
              onClick={() => runAgentAnalysis(activeAgent)}
              disabled={isAgentRequesting}
              className="w-full bg-[#FF5300] hover:bg-orange-600 disabled:bg-neutral-800 text-white font-bold py-3.5 px-6 rounded-xl text-white font-mono uppercase tracking-widest text-[10px] cursor-pointer transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              {isAgentRequesting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  COMPILING SCIENTIFIC DOSSIER...
                </>
              ) : (
                <>
                  <Sparkles size={14} className="text-white" />
                  EXECUTE SPECIALIZED AI ANALYST
                </>
              )}
            </button>
          </div>

          {/* Agent Output Terminal screen */}
          <div className="xl:col-span-8">
            <div className="bg-[#05070a] border border-white/5 rounded-xl p-5 min-h-[290px] relative flex flex-col justify-between overflow-hidden shadow-inner">
              
              {/* Header coordinate decor */}
              <div className="flex items-center justify-between text-[8px] text-slate-500 font-mono pb-2 border-b border-white/5">
                <span>TERMINAL READOUT MODULE: {activeAgent.toUpperCase()} // SYS ACTIVE</span>
                <span>SECURE CACHE PORT: 3000</span>
              </div>

              <div className="flex-1 overflow-y-auto max-h-[350px] p-2 pr-1 select-text">
                {agentResponse ? (
                  <div className="text-xs text-slate-300 leading-normal font-sans space-y-3 prose prose-invert max-w-none">
                    <div className="whitespace-pre-wrap leading-relaxed select-text font-sans text-slate-200">
                      {agentResponse}
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-16 space-y-3 font-sans">
                    <div className="w-10 h-10 bg-[#121926]/40 text-slate-400 border border-white/5 rounded-xl flex items-center justify-center mx-auto shadow-sm">
                      <Sparkles size={18} />
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] uppercase font-bold text-white tracking-widest font-mono">Agent Terminal Screen Ready</div>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto leading-normal">
                        Select an agency from the top and click "EXECUTE SPECIALIZED AI ANALYST" to run full context patent evaluation with Gemini 3 Series engines.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Terminal footer toolbar */}
              {agentResponse && (
                <div className="flex items-center justify-between border-t border-white/5 pt-3 text-[10px] text-slate-500 font-mono select-none">
                  <div>PREMIUM INTEL DOSSIER REPORT CONSTRUCTED</div>
                  <div className="flex gap-2.5">
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(agentResponse);
                      }}
                      className="flex items-center gap-1 hover:text-[#FF5300] transition-colors cursor-pointer"
                      title="Copy readout to buffer"
                    >
                      <Copy size={11} /> Copy Readout
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
