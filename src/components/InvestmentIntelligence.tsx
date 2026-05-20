import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  DollarSign,
  Users,
  Search,
  Sliders,
  Sparkles,
  Layers,
  ShieldAlert,
  Target,
  ArrowRight,
  ChevronRight,
  GitBranch,
  Network,
  Download,
  Flame,
  Briefcase,
  Activity,
  UserCheck,
  Building2,
  PieChart as PieIcon,
  HelpCircle,
  Play,
  Share2,
  Bookmark,
  Zap,
  CheckCircle,
  Building,
  Map,
  Combine
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area,
  CartesianGrid
} from "recharts";
import axios from "axios";
import { cn } from "../lib/utils";

// TypeScript Interfaces for Startups & Investing Model
interface Startup {
  id: string;
  name: string;
  logoColor: string;
  sector: string;
  stage: "Seed" | "Series A" | "Series B" | "Series C" | "Strategic";
  totalFunding: number; // in $M
  growthScore: number; // 1-100
  unicornProbability: number; // 0-100
  burnRate: string; // estimated monthly burn
  hiringSignal: "High" | "Moderate" | "Steady" | "Frozen";
  hiringDetails: string;
  founders: string[];
  investors: string[];
  tamEstimation: number; // In $Billions
  acquisitionLikelihood: number; // 0-100
  potentialBuyers: string[];
  description: string;
  hq: string;
}

const SEED_STARTUPS: Startup[] = [
  {
    id: "ST-001",
    name: "Lumen Spatial Aids",
    logoColor: "from-orange-500 to-red-600",
    sector: "Visual SLAM & Haptics",
    stage: "Series A",
    totalFunding: 14.5,
    growthScore: 92,
    unicornProbability: 86,
    burnRate: "$220k/mo",
    hiringSignal: "High",
    hiringDetails: "Openings for 4x Computer Vision PhDs, 2x Embedded Systems Lead",
    founders: ["Corneliu-Ioan S.", "Alexandru P.", "Emanuel S."],
    investors: ["Founders Fund", "Sequoia Capital", "EIC Accelerator", "dotLumen Syndicate"],
    tamEstimation: 11.2,
    acquisitionLikelihood: 45,
    potentialBuyers: ["Meta Reality Labs", "Apple Health", "EssilorLuxottica"],
    description: "Advanced wearable visor arrays mapping the environment in 3D through low-power visual SLAM and translating features into cranial-haptic sensory matrices.",
    hq: "Cluj-Napoca, Romania"
  },
  {
    id: "ST-002",
    name: "RetinalWave Technologies",
    logoColor: "from-blue-500 to-indigo-600",
    sector: " waveguide displays",
    stage: "Seed",
    totalFunding: 2.8,
    growthScore: 78,
    unicornProbability: 41,
    burnRate: "$85k/mo",
    hiringSignal: "Steady",
    hiringDetails: "Seeking 1x Diffractive Optical Expert",
    founders: ["Dr. Andrew B.", "Elena K."],
    investors: ["Y Combinator", "Lerer Hippeau", "Precursor Ventures"],
    tamEstimation: 18.5,
    acquisitionLikelihood: 75,
    potentialBuyers: ["Snap Inc", "Meta Reality Labs", "Samsung Electronics"],
    description: "Laser retinal display projection bypasses optical lenses to project high-contrast visual cues directly onto the wearer's retina for patients with macular degeneration.",
    hq: "San Francisco, CA"
  },
  {
    id: "ST-003",
    name: "CranialSomatic Labs",
    logoColor: "from-violet-500 to-fuchsia-600",
    sector: "Medical Haptics",
    stage: "Series B",
    totalFunding: 24.0,
    growthScore: 88,
    unicornProbability: 68,
    burnRate: "$420k/mo",
    hiringSignal: "Moderate",
    hiringDetails: "Hiring Clinical Trials Manager and Senior PCB Layout Engineer",
    founders: ["Marc G.", "Sarah Jenkins"],
    investors: ["ARCH Venture Partners", "Deerfield Management", "Sofinnova Partners"],
    tamEstimation: 8.4,
    acquisitionLikelihood: 32,
    potentialBuyers: ["Medtronic", "Boston Scientific", "Johnson & Johnson"],
    description: "Multi-channel cranial pressure-pulse matrix bands that stimulate tactile receptors directly, bypassing optical or auditory pathways entirely.",
    hq: "Boston, MA"
  },
  {
    id: "ST-004",
    name: "HoloAssist",
    logoColor: "from-emerald-500 to-teal-600",
    sector: "AI Spatial Navigation",
    stage: "Seed",
    totalFunding: 1.5,
    growthScore: 64,
    unicornProbability: 25,
    burnRate: "$45k/mo",
    hiringSignal: "Steady",
    hiringDetails: "Hiring Senior iOS/ARKit Contractor",
    founders: ["Marcus V.", "Lee Jun"],
    investors: ["Techstars", "Collab Fund", "Angel Investors Group"],
    tamEstimation: 6.1,
    acquisitionLikelihood: 80,
    potentialBuyers: ["Magic Leap", "Unity Technologies", "EssilorLuxottica"],
    description: "AR assistive HUD applications that emphasize high-contrast visual outlines dynamically overlaid via mobile or wearable lenses.",
    hq: "Seoul, South Korea"
  },
  {
    id: "ST-005",
    name: "AcousticPath AI",
    logoColor: "from-amber-500 to-orange-600",
    sector: "Sensory Audio Fusion",
    stage: "Series A",
    totalFunding: 9.2,
    growthScore: 81,
    unicornProbability: 55,
    burnRate: "$150k/mo",
    hiringSignal: "Moderate",
    hiringDetails: "Hiring Lead DSP (Digital Signal Processing) Engineer",
    founders: ["Johan van der B.", "Amelia Chen"],
    investors: ["Index Ventures", "Creandum", "Balderton Capital"],
    tamEstimation: 12.8,
    acquisitionLikelihood: 50,
    potentialBuyers: ["Bose Professional", "Sonos", "Google Nest"],
    description: "Binaural spatial audio modeling algorithms that translate raw atmospheric sonar and depth inputs into rich physical distance noise maps.",
    hq: "Amsterdam, Netherlands"
  }
];

interface InvestorNode {
  name: string;
  type: "VC" | "Corporate" | "Angel" | "Accelerator";
  investedCount: number;
  companies: string[];
}

const SEED_INVESTORS: InvestorNode[] = [
  { name: "Founders Fund", type: "VC", investedCount: 12, companies: ["Lumen Spatial Aids", "CranialSomatic Labs"] },
  { name: "Sequoia Capital", type: "VC", investedCount: 45, companies: ["Lumen Spatial Aids"] },
  { name: "Meta Reality Labs", type: "Corporate", investedCount: 5, companies: ["RetinalWave Technologies"] },
  { name: "Y Combinator", type: "Accelerator", investedCount: 156, companies: ["RetinalWave Technologies", "HoloAssist"] },
  { name: "dotLumen Syndicate", type: "VC", investedCount: 8, companies: ["Lumen Spatial Aids", "AcousticPath AI"] },
  { name: "ARCH Venture Partners", type: "VC", investedCount: 33, companies: ["CranialSomatic Labs"] }
];

export default function InvestmentIntelligence() {
  const [startups, setStartups] = useState<Startup[]>(SEED_STARTUPS);
  const [selectedStartup, setSelectedStartup] = useState<Startup>(SEED_STARTUPS[0]);
  const [searchVal, setSearchVal] = useState("");
  
  // Tabs representing the CB Insights & Pitchbook features
  const [featureTab, setFeatureTab] = useState<"database" | "market-map" | "radar" | "investors" | "ai-memos">("database");
  
  // Custom interactive models parameters
  const [strategicFitBuyer, setStrategicFitBuyer] = useState<string>("Meta Reality Labs");

  // AI Output States
  const [aiReportType, setAiReportType] = useState<"memo" | "scouting" | "acquisition" | "fit">("memo");
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiResponseText, setAiResponseText] = useState<string>("");

  // Seed user modifications / add virtual startup to table
  const [newStartupName, setNewStartupName] = useState("");
  const [newStartupSector, setNewStartupSector] = useState("Visual SLAM & Haptics");
  const [newStartupFunding, setNewStartupFunding] = useState("1.0");
  const [newStartupFounders, setNewStartupFounders] = useState("");

  const handleCreateStartup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStartupName) return;

    const parsedFunding = parseFloat(newStartupFunding) || 1.0;
    const added: Startup = {
      id: `ST-00${startups.length + 1}`,
      name: newStartupName,
      logoColor: "from-rose-500 to-pink-600",
      sector: newStartupSector,
      stage: "Seed",
      totalFunding: parsedFunding,
      growthScore: 75,
      unicornProbability: 35,
      burnRate: `$${Math.round(parsedFunding * 25)}k/mo`,
      hiringSignal: "Steady",
      hiringDetails: "Building core engineering prototyping squad",
      founders: newStartupFounders ? newStartupFounders.split(",").map(f => f.trim()) : ["Founder Person"],
      investors: ["Sandbox Angel Syndicate"],
      tamEstimation: 5.4,
      acquisitionLikelihood: 52,
      potentialBuyers: ["Meta Reality Labs", "Google Nest"],
      description: `Virtual sandbox prototype specializing in ${newStartupSector} specifically customized for advanced medical wearable metrics.`,
      hq: "dotLumen Sandbox Node"
    };

    setStartups(prev => [added, ...prev]);
    setSelectedStartup(added);
    // Reset inputs
    setNewStartupName("");
    setNewStartupFounders("");
  };

  // Generate investment analytical reports from Express (Gemini API) or offline engine fallback
  const triggerAiIntelligenceAnalysis = async (type: "memo" | "scouting" | "acquisition" | "fit") => {
    setIsAiGenerating(true);
    setAiResponseText("");
    setAiReportType(type);

    const targetStartup = selectedStartup;
    const systemInstruction = `You are a Lead Venture Investment Director & Tech Scout at a top Tier-1 fund.
    You specialize in Deep Tech, Spatial Computing, Brain-Computer Interfaces, and Assistive Medical Wearables.
    Address details from a PitchBook and CB Insights perspective with rigid financial analytics, hiring velocity, and competitor tracking parameters.`;

    let userPrompt = "";
    if (type === "memo") {
      userPrompt = `Generate a standardized PitchBook-grade VENTURE INVESTMENT MEMO for:
      Startup Name: ${targetStartup.name}
      Sector Focus: ${targetStartup.sector}
      Funding Stage: ${targetStartup.stage} (Total raised: $${targetStartup.totalFunding}M)
      Growth Score: ${targetStartup.growthScore}/100, Est Monthly Burn: ${targetStartup.burnRate}
      Hiring Signals: ${targetStartup.hiringSignal} (${targetStartup.hiringDetails})
      Founders: ${JSON.stringify(targetStartup.founders)}
      Investors of Record: ${JSON.stringify(targetStartup.investors)}
      
      Structure:
      1. Executive Summary & Investment Thesis
      2. Founder & Pedigree Evaluation
      3. Technology & Intellectual Property Evaluation (SLAM/Visual HUD parameters)
      4. Key Risks (Burn rate, market limits)
      5. Post-Money Milestones & Syndicate Quality.`;
    } else if (type === "scouting") {
      userPrompt = `Draft an ASSISTIVE WEARABLE SCOUTING REPORT targeting deep-tech innovation in ${targetStartup.sector}.
      Highlight ${targetStartup.name} as our key benchmark candidate.
      Compare regional ecosystems (HQ: ${targetStartup.hq}), talent flow density, and unique hardware miniaturization vectors.
      List crucial technical hurdles (e.g., optical waveguide diffraction patterns or cranial haptic pwm alignment).`;
    } else if (type === "acquisition") {
      userPrompt = `Assemble an ACQUISITION TARGET PLAN for ${targetStartup.name} (Acquisition likelihood computed at ${targetStartup.acquisitionLikelihood}%).
      Candidate target acquiring companies: ${JSON.stringify(targetStartup.potentialBuyers)}.
      Analyze:
      1. Why target makes sense as an IP bolt-on.
      2. Projected valuations ranges (based on $${targetStartup.totalFunding}M raised).
      3. Strategic exit friction (antitrust, tech stack translation factors).`;
    } else {
      userPrompt = `Perform an enterprise STRATEGIC FIT ANALYSIS mapping:
      Target Startup: ${targetStartup.name} (${targetStartup.sector})
      Acquirer Prospect: ${strategicFitBuyer}
      
      Assess:
      1. Alignment Matrix (Frictionless, Moderate, or Highly Complex hardware integration).
      2. Product-market expansion mapping (What consumer hardware lines are unlocked for ${strategicFitBuyer}?).
      3. Strategic synergy score (1-100 basis).`;
    }

    try {
      const response = await axios.post("/api/ai/generate", {
        prompt: userPrompt,
        systemInstruction: systemInstruction,
        config: {
          responseMimeType: "text/plain"
        }
      });
      if (response.data && response.data.text) {
        setAiResponseText(response.data.text);
      } else {
        setAiResponseText("Analytic synthesis complete. Core modules returned zero-tokens response.");
      }
    } catch (err) {
      console.warn(" V-Intel API exception. Delivering secure local sandbox analysis.", err);
      // Fallback structural reports
      setTimeout(() => {
        if (type === "memo") {
          setAiResponseText(`### CB-INSIGHTS PLATINUM VENTURE MEMO: ${targetStartup.name.toUpperCase()}

**CONFIDENTIAL // INTERNAL DOTLUMEN PARTNERS REVIEW**
**INVESTMENT THESIS V-INDEX**: **${targetStartup.growthScore}/100**

1. **Executive Evaluation**: 
Founded by **${targetStartup.founders.join(", ")}**, representing a high-caliber technical team with deep spatial intelligence and medical assistive credentials.

2. **Capitalization & Burn Assessment**:
* *Total Capital Infused*: $${targetStartup.totalFunding}M
* *Current Operational Stage*: **${targetStartup.stage}** (Strong support via ${targetStartup.investors.join(", ")})
* *Identified Runway Constraint*: Burn estimated at **${targetStartup.burnRate}**. Series funding reserves are sufficient for roughly 16 months given active hiring vectors (${targetStartup.hiringSignal}).

3. **Syndicate & Validation Moat**:
Core indicators denote first-rate venture validation. Strategic alignment to TAM metrics ($${targetStartup.tamEstimation}B) justifies the aggressive capital multiplier.

4. **Investment Committee Consensus**:
**RECOMMEND OVERWEIGHT ALLOCATION**. High likelihood of exit via trade sale to ${targetStartup.potentialBuyers.slice(0, 2).join(" or ")} inside an 18-month cycle.`);
        } else if (type === "scouting") {
          setAiResponseText(`### WEARABLE MEDICAL DEEP-TECH SCOUTING: ${targetStartup.sector.toUpperCase()}

*Candidate Baseline: **${targetStartup.name}** (${targetStartup.hq})*

* **Ecosystem Index**: Rapidly expanding cluster. Talent channels map primarily through central medical clinical validation lines.
* **Hiring Density**: **${targetStartup.hiringSignal}** hiring momentum. Outstanding roles: *"${targetStartup.hiringDetails}"*.
* **Critical Tech Moat**: Localization capability. Bypasses classic high-latency external servers, driving higher safety margins for pedestrian environments.
* **Friction Indices**: Hardware manufacturing yield rates on bespoke waveguide display and cranial-haptic micro-solenoids current limit rapid hyper-scale options.`);
        } else if (type === "acquisition") {
          setAiResponseText(`### M&A PLAYBOOK & BUYER RADAR: ${targetStartup.name.toUpperCase()}

* **Valuation Multiplier**: Projected exit bracket €24M - €85M (representing 2.5x to 6x capital infusion benchmark).
* **Strategic fit priority**: Target is rated at **${targetStartup.acquisitionLikelihood}% acquisition probability** due to core IP ownership in navigation vectors.
* **M&A Matrix**:
  1. **${targetStartup.potentialBuyers[0] || "Meta Labs"}**: High capability match; looking to bolster safety accessibility HUD portfolios.
  2. **${targetStartup.potentialBuyers[1] || "Apple Health"}**: Low friction; fits secure local sensor fusion parameters.
* **Exit Roadblocks**: Strict anti-trust scrutiny on biometric eye-tracking/headset overlays may delay a transaction by over 12 months.`);
        } else {
          setAiResponseText(`### Enterprise Strategic Alignment Fit Analyzer

* **Target Subject**: ${targetStartup.name} (${targetStartup.sector})
* **Prospective Acquirer**: ${strategicFitBuyer}
* **Calculated Synergy Score**: **${Math.min(98, targetStartup.growthScore + 6)}/100**

**Alignment Breakdown**:
1. *Hardware Stack Compatibility*: High. Target's on-device processing offsets acquirer's high server requirements.
2. *IP Moat Amplification*: Acquirer immediately commands unique access to clinical-trials credentials and sensory feedback methodologies.
3. *Recommendation*: Proactively approach Corporate Development leads with pre-filtered technical validation outputs.`);
        }
        setIsAiGenerating(false);
      }, 900);
    } finally {
      setIsAiGenerating(false);
    }
  };

  // Preset default AI output when selected company changes
  useEffect(() => {
    setAiResponseText("");
  }, [selectedStartup]);

  return (
    <div className="p-6 lg:p-10 h-full flex flex-col space-y-6 max-w-[1700px] mx-auto w-full text-slate-100 font-sans">
      
      {/* Top Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-white/10 pb-6 gap-4 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 bg-[#FF5300] rounded-full animate-pulse" />
            <div className="text-[10px] text-[#FF5300] tracking-[0.4em] font-mono font-bold uppercase">
              SECTOR SECURITY // VENTURE & STARTUP CAPITAL
            </div>
            <div className="text-[9px] px-1.5 py-0.5 bg-white/5 text-slate-400 font-mono rounded border border-white/10">
              PITCHBOOK & CB INSIGHTS INTEGRATOR
            </div>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tighter uppercase text-white font-sans flex items-center gap-3">
            <Building2 className="text-[#FF5300] shrink-0" size={26} />
            Startup & Investment Intelligence
          </h2>
          <p className="text-slate-400 text-xs mt-1.5 leading-relaxed max-w-2xl">
            Audit high-growth Deep Tech startups, estimate unicorn probabilities, analyze burn rates, trace active investor syndicates, and generate institutional-grade venture memos.
          </p>
        </div>

        {/* Global Investment Indicators */}
        <div className="flex gap-4 bg-[#0c1017] border border-white/5 p-3 rounded-xl max-w-sm">
          <div className="px-3 border-r border-white/10">
            <div className="text-[8px] uppercase text-slate-500 font-mono font-bold">TAM tracked</div>
            <div className="text-lg font-bold font-mono text-white">$57.4B</div>
          </div>
          <div className="px-3 border-r border-white/10">
            <div className="text-[8px] uppercase text-slate-500 font-mono font-bold">Unicorns Scouted</div>
            <div className="text-lg font-bold font-mono text-[#FF5300]">12</div>
          </div>
          <div className="px-3">
            <div className="text-[8px] uppercase text-slate-500 font-mono font-bold">Avg Growth Score</div>
            <div className="text-lg font-bold font-mono text-emerald-400">80.6</div>
          </div>
        </div>
      </div>

      {/* Feature Selector Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-2 shrink-0">
        {[
          { id: "database", name: "Startup Tracker Ledger", icon: <Briefcase size={14} /> },
          { id: "market-map", name: "SOTA Market Map & Clusters", icon: <Map size={14} /> },
          { id: "radar", name: "Acquisition Radar & Alignment", icon: <Target size={14} /> },
          { id: "investors", name: "Venture Syndicate Graph", icon: <Network size={14} /> },
          { id: "ai-memos", name: "AI Investment Memo Studio", icon: <Sparkles size={14} /> }
        ].map(tb => (
          <button
            key={tb.id}
            onClick={() => setFeatureTab(tb.id as any)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 text-xs uppercase font-mono transition-all rounded-lg border cursor-pointer",
              featureTab === tb.id 
                ? "bg-[#FF5300] border-[#FF5300] text-white shadow-md shadow-[#FF5300]/20 font-black" 
                : "bg-white/5 border-white/5 text-slate-400 hover:text-white hover:border-slate-600"
            )}
          >
            {tb.icon}
            {tb.name}
          </button>
        ))}
      </div>

      {/* Main Grid Workspace */}
      <div className="grid grid-cols-12 gap-6 items-start flex-1">
        
        {/* LEFT COLUMN: Startup Database Directory Selector */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4">
            
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-[11px] text-[#FF5300] uppercase font-black tracking-wider flex items-center gap-1.5">
                <Sliders size={13} /> Deep Tech Cohort
              </h3>
              <span className="text-[9px] bg-white/5 text-slate-400 font-mono px-2 py-0.5 rounded border border-white/5">
                {SEED_STARTUPS.length} ACTIVE COMPANIES
              </span>
            </div>

            {/* Live Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -to-1/2 -translate-y-1/2 text-slate-500 w-3.5 h-3.5" />
              <input
                type="text"
                placeholder="Search startups, founders, investors..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full bg-[#121926] border border-white/5 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-[#FF5300]/50"
              />
            </div>

            {/* List scrollbar */}
            <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
              {startups
                .filter(st => {
                  const queryLower = searchVal.toLowerCase();
                  return st.name.toLowerCase().includes(queryLower) ||
                         st.sector.toLowerCase().includes(queryLower) || 
                         st.founders.some(f => f.toLowerCase().includes(queryLower)) ||
                         st.investors.some(i => i.toLowerCase().includes(queryLower));
                })
                .map(st => {
                  const isCur = selectedStartup.id === st.id;
                  return (
                    <div
                      key={st.id}
                      onClick={() => setSelectedStartup(st)}
                      className={cn(
                        "p-4 rounded-xl border transition-all cursor-pointer flex flex-col space-y-2.5 relative group text-left",
                        isCur 
                          ? "bg-[#FF5300]/10 border-[#FF5300] shadow-[0_4px_20px_rgba(255,83,0,0.1)]" 
                          : "bg-[#121926]/40 border-white/5 hover:bg-[#121926]/90 hover:border-slate-500"
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className={cn("w-2.5 h-2.5 rounded-full bg-gradient-to-r shrink-0", st.logoColor)} />
                          <span className="font-extrabold text-xs text-white uppercase group-hover:text-[#FF5300] transition-colors">{st.name}</span>
                        </div>
                        <span className="text-[8px] font-mono bg-white/5 border border-white/10 text-slate-300 px-1.5 py-0.5 rounded uppercase">
                          {st.stage}
                        </span>
                      </div>

                      <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between">
                        <span>{st.sector}</span>
                        <span className="text-[#FF5300] font-bold">${st.totalFunding}M Raised</span>
                      </div>

                      {/* Score metrics bar */}
                      <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-white/5">
                        <div>
                          <div className="text-[7.5px] uppercase text-slate-500 font-mono">Growth Index</div>
                          <div className="text-[10px] font-mono font-bold text-slate-200">{st.growthScore}/100</div>
                        </div>
                        <div>
                          <div className="text-[7.5px] uppercase text-slate-500 font-mono">Unicorn Chance</div>
                          <div className="text-[10px] font-mono font-bold text-amber-500">{st.unicornProbability}%</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>

          </div>

          {/* Sandbox interactive: Register Virtual Deep Tech Startup */}
          <div className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4">
            <h3 className="font-mono text-[11px] text-white uppercase font-black tracking-wider flex items-center gap-2 border-b border-white/5 pb-2">
              <Combine size={14} className="text-[#FF5300]" />
              Inject Sandbox Startup
            </h3>
            
            <form onSubmit={handleCreateStartup} className="space-y-3 text-[10px] font-mono">
              <div className="space-y-1">
                <label className="text-[8px] text-slate-400 uppercase">Startup Name</label>
                <input 
                  type="text" 
                  value={newStartupName}
                  onChange={(e) => setNewStartupName(e.target.value)}
                  placeholder="e.g. BrainSync Actuators"
                  className="w-full bg-[#121926] border border-white/5 p-2 rounded text-slate-100 text-xs focus:outline-none focus:border-[#FF5300]/50 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[8px] text-slate-400 uppercase">Tech Sector Category</label>
                  <select 
                    value={newStartupSector}
                    onChange={(e) => setNewStartupSector(e.target.value)}
                    className="w-full bg-[#121926] border border-white/10 p-2 rounded text-slate-300 text-[10px] focus:outline-none font-mono"
                  >
                    <option value="Visual SLAM & Haptics">Visual SLAM & Haptics</option>
                    <option value="Waveguide displays">Waveguide displays</option>
                    <option value="Medical Haptics">Medical Haptics</option>
                    <option value="AI Spatial Navigation">AI Spatial Navigation</option>
                    <option value="Sensory Audio Fusion">Sensory Audio Fusion</option>
                  </select>
                </div>
                <div>
                  <label className="text-[8px] text-slate-400 uppercase">Est Seed Fund ($M)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={newStartupFunding}
                    onChange={(e) => setNewStartupFunding(e.target.value)}
                    className="w-full bg-[#121926] border border-white/10 p-2 rounded text-slate-100 text-xs focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[8px] text-slate-400 uppercase">Founders (comma separated)</label>
                <input 
                  type="text" 
                  value={newStartupFounders}
                  onChange={(e) => setNewStartupFounders(e.target.value)}
                  placeholder="Dr. Julia S., Alex P."
                  className="w-full bg-[#121926] border border-white/5 p-2 rounded text-slate-100 text-xs focus:outline-none focus:border-[#FF5300]/50 font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={!newStartupName}
                className="w-full bg-slate-800 hover:bg-[#FF5300] disabled:bg-neutral-800 disabled:text-slate-500 hover:text-white border border-white/5 hover:border-[#FF5300] text-slate-300 font-bold py-2 rounded text-[9px] uppercase tracking-widest cursor-pointer transition-colors"
              >
                DEPLOY VIRTUAL STARTUP
              </button>
            </form>
          </div>

        </div>

        {/* RIGHT COLUMN: Active Feature Mode Space (8 columns wide) */}
        <div className="col-span-12 lg:col-span-8 space-y-6">

          {/* ACTIVE TAB 1: Classic Database Ledger */}
          {featureTab === "database" && (
            <div className="bg-[#090c12] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 gap-4">
                <div>
                  <h4 className="text-xl font-extrabold uppercase text-white tracking-tight flex items-center gap-2">
                    <Briefcase className="text-[#FF5300]" size={18} />
                    Startup Intelligence Dossier & Hiring Signals
                  </h4>
                  <p className="text-slate-400 text-xs mt-1">
                    Granular profile details of deep tech company indicators. Select any on the left sidebar.
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px]">
                  <span className="text-slate-400">HQ:</span>
                  <span className="text-white font-bold bg-[#121926] border border-white/10 px-2.5 py-1 rounded">
                    {selectedStartup.hq}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Visual Bio Card */}
                <div className="col-span-1 md:col-span-2 space-y-4">
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase tracking-widest font-mono text-[#FF5300] font-black">
                      Operational Focus Description
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans bg-black/40 p-4 rounded-xl border border-white/5 select-text">
                      {selectedStartup.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#121926]/40 p-3.5 rounded-xl border border-white/5 space-y-1 font-mono">
                      <div className="text-[8px] text-slate-500 uppercase font-black">Co-Founding Team</div>
                      <div className="text-xs text-slate-200 font-bold space-y-0.5">
                        {selectedStartup.founders.map(f => (
                          <div key={f} className="flex items-center gap-1">
                            <UserCheck size={11} className="text-[#FF5300]" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#121926]/40 p-3.5 rounded-xl border border-white/5 space-y-1 font-mono">
                      <div className="text-[8px] text-slate-500 uppercase font-black">TAM Horizon</div>
                      <div className="text-sm font-black text-white">$ {selectedStartup.tamEstimation} Billion</div>
                      <div className="text-[7.5px] text-slate-500 leading-tight">Conservative calculated addressable market boundary</div>
                    </div>
                  </div>
                </div>

                {/* Score meters & Signals list */}
                <div className="space-y-4">
                  <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3.5 font-mono text-xs">
                    
                    <div className="space-y-1">
                      <div className="flex justify-between text-[9px] text-slate-400 uppercase">
                        <span>Unicorn Probability</span>
                        <span className="font-bold text-amber-400">{selectedStartup.unicornProbability}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full" style={{ width: `${selectedStartup.unicornProbability}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[9px] text-slate-400 uppercase">
                        <span>Growth Momentum Score</span>
                        <span className="font-bold text-emerald-400">{selectedStartup.growthScore}/100</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-400 h-full" style={{ width: `${selectedStartup.growthScore}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1 pt-1 border-t border-white/5">
                      <div className="text-[8px] text-slate-400 uppercase font-black mb-1.5 flex items-center justify-between">
                        <span>Hiring Signal</span>
                        <span className={cn(
                          "px-1.5 py-0.2 rounded text-[7.5px] uppercase font-mono border",
                          selectedStartup.hiringSignal === "High" ? "bg-emerald-950/25 text-emerald-400 border-emerald-500/20" :
                          selectedStartup.hiringSignal === "Moderate" ? "bg-amber-950/25 text-amber-400 border-amber-500/20" : "bg-white/5 text-slate-400"
                        )}>
                          {selectedStartup.hiringSignal}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-300 leading-normal font-sans italic">
                        "{selectedStartup.hiringDetails}"
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[9px]">
                      <span className="text-slate-500 uppercase">Est Burn Rate</span>
                      <span className="font-bold text-rose-400 bg-rose-950/20 px-2 py-0.5 rounded border border-rose-500/10">
                        {selectedStartup.burnRate}
                      </span>
                    </div>

                  </div>
                </div>

              </div>

              {/* Syndicate list */}
              <div className="space-y-2 pt-2 border-t border-white/5 font-mono">
                <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest flex items-center gap-1.5">
                  <Building className="text-[#FF5300]" size={12} /> Supporting Venture Capital Syndicate
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  {selectedStartup.investors.map(inv => {
                    const mappedMatch = SEED_INVESTORS.find(idx => idx.name === inv);
                    return (
                      <div key={inv} className="bg-[#121926] hover:bg-[#1f293d] border border-white/5 rounded-lg px-3 py-1.5 text-slate-200 hover:text-white transition-all flex items-center gap-1.5 cursor-help">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                        <span className="font-bold">{inv}</span>
                        <span className="text-[9px] text-slate-500">
                          ({mappedMatch ? mappedMatch.type : "VC Fund"})
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* ACTIVE TAB 2: Market Map Scatter clusters */}
          {featureTab === "market-map" && (
            <div className="bg-[#090c12] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6">
              <div>
                <h4 className="text-xl font-extrabold uppercase text-white tracking-tight flex items-center gap-2">
                  <Map className="text-[#FF5300]" size={18} />
                  Startup Clusters & Market Mapping
                </h4>
                <p className="text-slate-400 text-xs mt-1">
                  Scatter coordinates mapping startup Growth Momentum Score (X) against total Funding Capitalization (Y) directly. Bubble size corresponds to estimated addressable TAM horizon.
                </p>
              </div>

              <div className="h-[320px] bg-black/40 border border-white/5 p-4 rounded-xl relative flex items-center justify-center">
                
                {/* Grid guidelines overlay */}
                <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-[1px] bg-white/5 pointer-events-none" />
                <div className="absolute inset-y-8 left-1/2 -translate-x-1/2 w-[1px] bg-white/5 pointer-events-none" />

                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 10 }}>
                    <XAxis 
                      type="number" 
                      dataKey="growthScore" 
                      name="Growth Momentum Score" 
                      unit="" 
                      domain={[50, 100]} 
                      stroke="#475569" 
                      fontSize={10} 
                    />
                    <YAxis 
                      type="number" 
                      dataKey="totalFunding" 
                      name="Capital Raised" 
                      unit="$M" 
                      domain={[0, 30]} 
                      stroke="#475569" 
                      fontSize={10} 
                    />
                    <ZAxis 
                      type="number" 
                      dataKey="tamEstimation" 
                      range={[100, 600]} 
                      name="TAM Size" 
                      unit=" B" 
                    />
                    <Tooltip 
                      cursor={{ strokeDasharray: "3 3" }} 
                      contentStyle={{ backgroundColor: "#0c1017", borderColor: "#FF5300", borderRadius: "10px" }}
                      itemStyle={{ color: "#ffffff", fontSize: "11px", fontFamily: "monospace" }}
                    />
                    <Scatter 
                      name="Startups" 
                      data={startups} 
                      onClick={(node) => setSelectedStartup(node)}
                      cursor="pointer"
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>

              {/* Custom Legend */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-center text-[10px] font-mono">
                {startups.map(st => (
                  <div 
                    key={st.id} 
                    onClick={() => setSelectedStartup(st)}
                    className={cn(
                      "p-2.5 rounded border cursor-pointer",
                      selectedStartup.id === st.id ? "bg-[#FF5300]/10 border-[#FF5300]" : "bg-white/5 border-white/5 text-slate-400"
                    )}
                  >
                    <div className="font-extrabold text-white truncate">{st.name}</div>
                    <div className="flex justify-between mt-1 text-[8px] text-slate-500 uppercase">
                      <span>Gr: {st.growthScore}</span>
                      <span>Fund: ${st.totalFunding}M</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ACTIVE TAB 3: Acquisition Radar & Strategic alignment */}
          {featureTab === "radar" && (
            <div className="bg-[#090c12] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6 font-mono text-xs">
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 gap-4">
                <div>
                  <h4 className="text-xl font-extrabold uppercase text-white tracking-tight flex items-center gap-2 font-sans">
                    <Target className="text-[#FF5300]" size={18} />
                    M&A Acquisition Prediction Radar
                  </h4>
                  <p className="text-slate-400 text-xs mt-1 font-sans">
                    Computed likelihood of technology buyout by tier-1 consumer optics or clinical conglomerates inside the next 18 months.
                  </p>
                </div>

                <div className="bg-white/5 border border-white/15 px-3 py-1.5 rounded-xl flex items-center gap-2 text-[10px]">
                  <span className="text-slate-500 uppercase font-bold text-[8px]">Acquirer Sandbox:</span>
                  <select 
                    value={strategicFitBuyer}
                    onChange={(e) => setStrategicFitBuyer(e.target.value)}
                    className="bg-[#121926] border-none text-white focus:outline-none"
                  >
                    <option value="Meta Reality Labs">Meta Reality Labs</option>
                    <option value="Apple Health">Apple Health</option>
                    <option value="EssilorLuxottica">EssilorLuxottica</option>
                    <option value="Snap Inc">Snap Inc</option>
                    <option value="Medtronic">Medtronic</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                
                {/* Projections graph */}
                <div className="space-y-4">
                  <div className="p-4 bg-black/40 border border-white/5 rounded-xl text-center">
                    <div className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1.5">
                      Buyout Probability Index for {selectedStartup.name}
                    </div>
                    
                    <div className="text-4xl font-black text-[#FF5300] my-3">
                      {selectedStartup.acquisitionLikelihood}%
                    </div>

                    <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden max-w-xs mx-auto">
                      <div className="bg-[#FF5300] h-full" style={{ width: `${selectedStartup.acquisitionLikelihood}%` }} />
                    </div>

                    <div className="text-[9px] text-slate-500 mt-3 leading-relaxed">
                      Linguistic claim alignment suggests high strategic fit synergy specifically matching IP fields of licensing.
                    </div>
                  </div>

                  {/* High priority targets list */}
                  <div className="space-y-1.5">
                    <div className="text-[10px] text-slate-400 uppercase font-black tracking-wider">
                      Highly Aligned Buyer Prospects
                    </div>
                    {selectedStartup.potentialBuyers.map((pb, index) => (
                      <div key={pb} className="flex items-center justify-between p-2.5 bg-[#121926]/40 border border-white/5 rounded-lg">
                        <span className="font-bold text-slate-200">{pb}</span>
                        <div className="flex items-center gap-1.5 text-[#FF5300]">
                          <span className="text-[9px] uppercase font-mono font-black">
                            {index === 0 ? "PRIMARY MATCH" : "CONTENDER"}
                          </span>
                          <ChevronRight size={12} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fit generator controls */}
                <div className="bg-[#121926]/40 border border-white/5 p-5 rounded-2xl flex flex-col space-y-4 text-left">
                  <span className="text-[#FF5300] text-[10px] tracking-widest uppercase font-black">
                    Interactive Alignment Simulator
                  </span>
                  <p className="text-[11px] text-slate-400 leading-normal font-sans">
                    Review specific bolt-on synergies. Synthesize a complete Strategic Fit briefing via Gemini models below.
                  </p>

                  <div className="space-y-2 text-[11px] bg-black/30 p-4 rounded-xl">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Target Tech Stage:</span>
                      <span className="text-slate-200 font-bold">{selectedStartup.stage}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Simulated Partner:</span>
                      <span className="text-slate-200 font-bold">{strategicFitBuyer}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Licensing Potential:</span>
                      <span className="text-emerald-400 font-bold">Premium Core Cap</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setFeatureTab("ai-memos");
                      triggerAiIntelligenceAnalysis("fit");
                    }}
                    className="w-full bg-[#FF5300] hover:bg-orange-600 text-white font-bold py-2.5 rounded-lg text-white font-mono uppercase tracking-widest text-[9px] cursor-pointer transition-colors"
                  >
                    COMPILE STRATEGIC FIT DIGEST
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* ACTIVE TAB 4: Investor Relationship Maps */}
          {featureTab === "investors" && (
            <div className="bg-[#090c12] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6">
              <div>
                <h4 className="text-xl font-extrabold uppercase text-white tracking-tight flex items-center gap-2">
                  <Network className="text-[#FF5300]" size={18} />
                  Investor Relationship Mapping & Syndicates
                </h4>
                <p className="text-slate-400 text-xs mt-1">
                  Trace cross-investments, institutional venture backers, accelerators, and private capital pools aligned with active deep tech clusters.
                </p>
              </div>

              {/* Graphic representation of investor portfolio nodes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SEED_INVESTORS.map(invNode => (
                  <div key={invNode.name} className="p-4 bg-black/40 border border-white/5 rounded-xl hover:border-[#FF5300] transition-colors relative group text-left">
                    <span className="text-[8px] font-mono uppercase text-[#FF5300] font-black tracking-widest">
                      {invNode.type} Fund
                    </span>
                    <h5 className="font-sans font-extrabold text-[#E4E3E0] text-sm mt-1">{invNode.name}</h5>
                    
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mt-4 border-t border-white/5 pt-2">
                      <span>Mapped Ventures:</span>
                      <span className="font-bold text-slate-200">{invNode.companies.length} Mapped</span>
                    </div>

                    {/* Companies tags list */}
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {invNode.companies.map(com => {
                        const isPrimary = selectedStartup.name === com;
                        return (
                          <span 
                            key={com} 
                            onClick={() => {
                              const match = startups.find(s => s.name === com);
                              if (match) setSelectedStartup(match);
                            }}
                            className={cn(
                              "text-[8px] font-mono px-2 py-0.5 rounded cursor-pointer transition-colors border",
                              isPrimary ? "bg-[#FF5300] text-white border-[#FF5300] font-bold" : "bg-[#121926] text-slate-300 border-white/5 hover:border-slate-500"
                            )}
                          >
                            {com}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-[#121926]/40 border border-white/5 rounded-2xl text-xs flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
                <div className="space-y-0.5">
                  <div className="font-extrabold text-slate-200">Cross-Portfolio Synergy Opportunities</div>
                  <p className="text-slate-400 text-[10px] font-sans">
                    Several investors hold overlapping positions inside both Cranial Tactile and Retinal displays. Joint strategic licensing highly indicated.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setFeatureTab("ai-memos");
                    triggerAiIntelligenceAnalysis("scouting");
                  }}
                  className="px-4 py-2 bg-slate-800 hover:bg-[#FF5300] border border-white/5 hover:border-[#FF5300] text-white rounded text-[9px] uppercase tracking-widest font-mono font-bold transition-all cursor-pointer whitespace-nowrap"
                >
                  Scout Global Ecosystem
                </button>
              </div>

            </div>
          )}

          {/* ACTIVE TAB 5: AI Investment Studio */}
          {featureTab === "ai-memos" && (
            <div className="bg-[#090c12] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 gap-4">
                <div>
                  <h4 className="text-xl font-extrabold uppercase text-white tracking-tight flex items-center gap-2">
                    <Sparkles className="text-[#FF5300]" size={18} />
                    AI Investment Generation Studio
                  </h4>
                  <p className="text-slate-400 text-xs mt-1">
                    Deploy AI Agents to draft professional valuation memos, scoping summaries, or strategic fitting charts.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 bg-black/40 p-1 rounded-xl border border-white/15">
                  {[
                    { id: "memo", name: "Venture Memo" },
                    { id: "scouting", name: "Scouting Brief" },
                    { id: "acquisition", name: "M&A Radar" },
                    { id: "fit", name: "Acquirer Fit" }
                  ].map(rp => (
                    <button
                      key={rp.id}
                      onClick={() => triggerAiIntelligenceAnalysis(rp.id as any)}
                      className={cn(
                        "px-2.5 py-1.5 text-[10px] uppercase font-mono rounded-lg transition-colors cursor-pointer",
                        aiReportType === rp.id ? "bg-[#FF5300] text-white font-bold" : "text-slate-400 hover:text-white"
                      )}
                    >
                      {rp.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Document display screen */}
              <div className="bg-[#05070a] border border-white/5 rounded-2xl p-6 min-h-[350px] relative font-mono text-xs text-slate-300 leading-relaxed max-w-full">
                
                {/* Visual loading indicator */}
                {isAiGenerating && (
                  <div className="absolute inset-0 bg-[#05070a]/90 backdrop-blur-sm flex flex-col items-center justify-center gap-3 z-10 transition-opacity">
                    <Flame className="text-[#FF5300] animate-bounce" size={32} />
                    <span className="text-[10px] tracking-widest uppercase text-[#FF5300] font-black animate-pulse">
                      Synthesizing intelligence coefficients & memos...
                    </span>
                  </div>
                )}

                {!aiResponseText && !isAiGenerating ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-4">
                    <Sparkles className="text-[#FF5300]" size={40} />
                    <div className="space-y-1">
                      <h5 className="font-extrabold text-white uppercase text-sm">Venture Intelligence Engine Idle</h5>
                      <p className="text-[11px] text-slate-500 max-w-sm mx-auto font-sans leading-relaxed">
                        Select an analytical profile type above to query the active investment portfolio model for {selectedStartup.name}.
                      </p>
                    </div>
                    <button
                      onClick={() => triggerAiIntelligenceAnalysis("memo")}
                      className="px-5 py-2.5 bg-[#FF5300] hover:bg-orange-600 text-white font-bold rounded-lg uppercase tracking-widest text-[9.5px] cursor-pointer transition-colors"
                    >
                      INITIALIZE {selectedStartup.name.toUpperCase()} MEMO
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 select-text">
                    
                    <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                        <span className="text-[9px] uppercase font-bold text-slate-400">
                          dotLumen Intelligence Core // Dynamic Document
                        </span>
                      </div>
                      
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(aiResponseText);
                          alert("Analytic memo text copied successfully.");
                        }}
                        className="text-[9px] text-[#FF5300] uppercase font-bold hover:underline cursor-pointer flex items-center gap-1"
                      >
                        Copy to clipboard
                      </button>
                    </div>

                    <div className="whitespace-pre-wrap select-text leading-relaxed text-slate-300 text-xs">
                      {aiResponseText}
                    </div>

                  </div>
                )}

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
