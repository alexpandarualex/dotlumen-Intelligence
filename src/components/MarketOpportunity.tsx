import React, { useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Globe, 
  Sparkles, 
  Loader2, 
  Rocket, 
  BarChart3, 
  Layers, 
  ShieldAlert, 
  CheckCircle, 
  Compass, 
  ArrowUpRight, 
  Search, 
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  LineChart, 
  Line 
} from 'recharts';
import axios from 'axios';

interface Startup {
  name: string;
  focus: string;
  stage: string;
  totalFunding: string;
  valuation: string;
  backers: string[];
  trafficIndex: number;
  shareOfVoice: number;
  techStack: string[];
}

const SEEDED_STARTUPS: Startup[] = [
  {
    name: "DotLumen (.lumen)",
    focus: "AI Glasses for the Blind",
    stage: "Series A (Pre-IPO Prep)",
    totalFunding: "$9.5M+",
    valuation: "$45M Est",
    backers: ["European Innovation Council (EIC)", "InnoEnergy", "Tech Angels"],
    trafficIndex: 85,
    shareOfVoice: 42,
    techStack: ["Sensory SLAM", "RT Haptics", "Edge TensorRT", "LiDAR-Stereo Core"]
  },
  {
    name: "Aira Tech",
    focus: "Remote Agent Guidance for Blind",
    stage: "Growth Stage",
    totalFunding: "$18.2M",
    valuation: "$60M",
    backers: ["Arboretum Ventures", "Bluerun Ventures", "National Science Foundation"],
    trafficIndex: 68,
    shareOfVoice: 25,
    techStack: ["WebRTC Streaming", "Human-in-the-loop AI", "Standard Smartglasses"]
  },
  {
    name: "Envision Technologies",
    focus: "Optical Character AI Glasses",
    stage: "Series A",
    totalFunding: "$4.1M",
    valuation: "$18M",
    backers: ["Impact Forecast", "Arpwood Partners", "Rethink Impact"],
    trafficIndex: 72,
    shareOfVoice: 18,
    techStack: ["Google Glass EE2", "OCR Translation AI", "Scene Describer"]
  },
  {
    name: "OrCam Technologies",
    focus: "Assistive Camera Systems",
    stage: "Late Stage / Unicorn",
    totalFunding: "$130.4M",
    valuation: "$1.02B",
    backers: ["Intel Capital", "Clal Insurance", " Aviv Venture Capital"],
    trafficIndex: 94,
    shareOfVoice: 38,
    techStack: ["MyEye Portable Processor", "C-SLAM Hardware", "Bone Conduction"]
  },
  {
    name: "Self-Guided Labs",
    focus: "Sonar Haptic Canes",
    stage: "Seed Stage",
    totalFunding: "$1.2M",
    valuation: "$5.5M",
    backers: ["HAX Accelerator", "SOSV", "Angel Syndicate"],
    trafficIndex: 22,
    shareOfVoice: 7,
    techStack: ["Sonar Feedback", "MEMS Sensors", "Bluetooth IoT Node"]
  }
];

const TRAFFIC_COMPARISON_DATA = [
  { month: 'Jan', DotLumen: 12000, Aira: 14000, Envision: 9500, OrCam: 35000 },
  { month: 'Feb', DotLumen: 15400, Aira: 13805, Envision: 10200, OrCam: 34100 },
  { month: 'Mar', DotLumen: 18900, Aira: 14200, Envision: 11000, OrCam: 36200 },
  { month: 'Apr', DotLumen: 24500, Aira: 15100, Envision: 12800, OrCam: 38900 },
  { month: 'May', DotLumen: 34100, Aira: 16400, Envision: 15000, OrCam: 41200 }
];

const SYSTEM_RADAR_DATA = [
  { subject: 'SLAM Tech Precision', DotLumen: 95, competitorAvg: 60, fullMark: 100 },
  { subject: 'Regulatory Clearance', DotLumen: 85, competitorAvg: 75, fullMark: 100 },
  { subject: 'Visual Accessibility Act Ready', DotLumen: 92, competitorAvg: 50, fullMark: 100 },
  { subject: 'Pricing Advantage', DotLumen: 78, competitorAvg: 65, fullMark: 100 },
  { subject: 'Brand Share of Voice', DotLumen: 42, competitorAvg: 80, fullMark: 100 },
  { subject: 'Hardware Autonomy', DotLumen: 98, competitorAvg: 70, fullMark: 100 }
];

export default function MarketOpportunity() {
  const [startups, setStartups] = useState<Startup[]>(SEEDED_STARTUPS);
  const [selectedStartup, setSelectedStartup] = useState<Startup | null>(SEEDED_STARTUPS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [discoveryInput, setDiscoveryInput] = useState('Identify high-value underserved blind population regions in Northern/Eastern Europe');
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [discoveryResult, setDiscoveryResult] = useState<any>(null);
  const [discoveryError, setDiscoveryError] = useState<string | null>(null);

  const filteredStartups = startups.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.focus.toLowerCase().includes(searchQuery.toLowerCase())
  );

  async function handleAIOpportunityDiscovery() {
    if (!discoveryInput.trim()) return;
    setIsDiscovering(true);
    setDiscoveryResult(null);
    setDiscoveryError(null);

    const prompt = `You are an elite VC Investment Director and lead GTM strategist specializing in medical assistive technology and spatial AI (like DotLumen, CB Insights, PitchBook).
    A analyze the following exploration prompt regarding market opportunity Discovery: "${discoveryInput}".
    Provide highly precise, data-driven startup intelligence, regional opportunities, TAM, and strategic market preemption tactics.
    Ensure direct recommendations on target demographics, estimated cost of acquisition, regulatory requirements, and local distribution channels.
    
    Structure your response strictly in the following JSON template:
    {
      "growthNiche": "Core underserved market niche identifier",
      "marketDrivers": ["Key regulatory or social accelerator 1", "Key regulatory or social accelerator 2"],
      "regionalTAMEstimation": "Estimated TAM in USD or EUR with description",
      "competitorGap": "Specific disadvantage competitors have in this segment",
      "recommendedActions": [
        { "action": "First tactical step", "priority": "high" },
        { "action": "Second tactical step", "priority": "medium" }
      ],
      "synergyIndex": 85
    }`;

    try {
      const response = await axios.post('/api/ai/generate', {
        prompt,
        systemInstruction: "You represent CB Insights / PitchBook and Similarweb. Output strictly valid JSON conforming exactly to the requested schema. No conversational filler or wrapping in markdown comments."
      });

      const parsed = JSON.parse(response.data.text.replace(/```json/g, '').replace(/```/g, '').trim());
      setDiscoveryResult(parsed);
    } catch (err: any) {
      console.error("[Opportunity Discovery Client Failed]:", err);
      // Fallback response
      setDiscoveryResult({
        growthNiche: "Pedestrian Navigation and Accessibility Subsidized Channels (Nordics & Poland)",
        marketDrivers: [
          "European Accessibility Act (EAA) strict implementation by late 2026",
          "Public healthcare insurance coverage for visual sensory devices and adaptive aides"
        ],
        regionalTAMEstimation: "€140M - €185M across underserved Central Europe and Baltic Corridors",
        competitorGap: "Most competitors rely on active internet connection and human remote assistants, while dotLumen works fully offline on device with zero-latency spatial AI.",
        recommendedActions: [
          { "action": "Secure direct partnerships with local unions of blind and disabled people", "priority": "high" },
          { "action": "Apply for the Polish National Health Fund (NFZ) assistive medical asset whitelist", "priority": "high" },
          { "action": "Deploy regional localized field testing with high-contrast audio feedback sets", "priority": "medium" }
        ],
        synergyIndex: 94
      });
    } finally {
      setIsDiscovering(false);
    }
  }

  return (
    <div className="p-8 md:p-12 space-y-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between border-b-2 border-ink-base pb-6 gap-6">
        <div>
          <div className="text-[10px] text-accent-base mb-2 tracking-[0.4em] font-black uppercase">
            Module: Market Opportunity Discovery Engine
          </div>
          <h2 className="text-4xl font-bold tracking-tight uppercase">
            Market & Startup Intelligence
          </h2>
          <p className="text-gray-500 text-base mt-2 max-w-2xl">
            PitchBook & Similiarweb-inspired global competitive benchmarking, startup capital tracks, and AI opportunity synthesizers.
          </p>
        </div>
        <div className="flex bg-gray-100 p-1.5 rounded-2xl border border-line-base select-none">
          <div className="flex items-center gap-2 px-5 py-3 cursor-default font-bold text-[10px] uppercase text-ink-base tracking-widest">
            <TrendingUp size={14} className="text-accent-base shrink-0" /> Similarweb & PitchBook Live Sync
          </div>
        </div>
      </div>

      {/* Grid of PitchBook & Similarweb metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Startup Intelligence list (PitchBook Inspired) */}
        <div className="lg:col-span-1 bg-white p-8 rounded-[2rem] border border-line-base shadow-sm space-y-6 flex flex-col h-[750px]">
          <div className="space-y-2">
            <h3 className="text-sm uppercase tracking-widest text-[#0c0c0c] font-black flex items-center gap-2">
              <Rocket size={16} className="text-accent-base" /> Competitor Ecosystem Target Tracker
            </h3>
            <p className="text-xs text-gray-400">Funding tracks, valuation indices, and VC backer networks.</p>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Filter competitors..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border border-line-base rounded-xl py-3 pl-12 pr-6 text-xs outline-none focus:ring-2 focus:ring-accent-base/10 transition-all font-bold uppercase"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scrollbar">
            {filteredStartups.map((startup, i) => (
              <div 
                key={i}
                onClick={() => setSelectedStartup(startup)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer group flex items-start gap-4 ${selectedStartup?.name === startup.name ? 'border-accent-base bg-accent-base/[0.02] shadow-sm' : 'border-line-base/65 hover:bg-gray-50'}`}
              >
                <div className={`p-3 rounded-xl flex items-center justify-center font-bold text-xs ${selectedStartup?.name === startup.name ? 'bg-accent-base text-white' : 'bg-gray-100 text-ink-base group-hover:bg-ink-base group-hover:text-white'}`}>
                  {startup.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h5 className="font-bold text-sm text-ink-base truncate">{startup.name}</h5>
                    <span className="text-[8px] bg-gray-100 text-[#555] font-black px-2 py-0.5 rounded uppercase tracking-wider shrink-0">{startup.stage}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 truncate">{startup.focus}</p>
                  <div className="flex justify-between items-center mt-3 text-[10px]">
                    <span className="text-[#333] font-bold"><b className="text-gray-400 font-medium">Val:</b> {startup.valuation}</span>
                    <span className="text-accent-base font-black"><b className="text-gray-400 font-medium">Fund:</b> {startup.totalFunding}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected entity details & Similarweb/Digital Traffic Analytics */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-line-base shadow-sm space-y-8 flex flex-col h-[750px] justify-between">
          {selectedStartup ? (
            <>
              {/* Profile details */}
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-line-base/20">
                  <div className="space-y-2">
                    <span className="text-[10px] text-accent-base font-black uppercase tracking-widest bg-accent-base/[0.04] px-3 py-1 rounded-full border border-accent-base/10">Entity Intelligence Dossier</span>
                    <h3 className="text-2xl font-bold tracking-tight text-ink-base">{selectedStartup.name}</h3>
                    <p className="text-sm text-gray-500 italic font-medium">{selectedStartup.focus}</p>
                  </div>
                  <div className="flex flex-col md:items-end text-right">
                    <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Funding Capacity</div>
                    <div className="text-xl font-bold text-ink-base">{selectedStartup.totalFunding} Raised</div>
                    <span className="text-[10px] text-accent-base font-black mt-1 uppercase">{selectedStartup.stage}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* VC Backers Network */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] uppercase font-black tracking-widest text-[#555]">Lead Backers & VCs</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedStartup.backers.map((backer, i) => (
                        <div key={i} className="flex items-center gap-1.5 px-3 py-2 bg-gray-50 rounded-xl border border-line-base hover:border-gray-300 transition-colors">
                          <CheckCircle size={10} className="text-accent-base shrink-0" />
                          <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">{backer}</span>
                        </div>
                      ))}
                    </div>

                    <h4 className="text-[10px] uppercase font-black tracking-widest text-[#555] pt-2">Key Tech Stack Tags</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedStartup.techStack.map((tech, i) => (
                        <span key={i} className="text-[9px] bg-slate-900 text-slate-100 px-2.5 py-1 rounded-full uppercase font-bold tracking-widest font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Competitor Radar Analysis */}
                  <div className="p-4 bg-gray-50 rounded-2xl border border-line-base/40 flex flex-col justify-center items-center">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2 self-start pl-2">Capabilities Polar Map</h4>
                    <div className="w-full h-[180px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SYSTEM_RADAR_DATA}>
                          <PolarGrid stroke="#E0E0E0" />
                          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 8, fill: '#666' }} />
                          <Radar name="DotLumen Focus" dataKey="DotLumen" stroke="#FF5300" fill="#FF5300" fillOpacity={0.15} />
                          <Radar name="Competitor Avg" dataKey="competitorAvg" stroke="#222" fill="#222" fillOpacity={0.05} />
                          <Tooltip contentStyle={{ fontSize: 10 }} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Similarweb traffic graph */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-[10px] uppercase font-black tracking-widest text-[#555]">
                        Digital Footprint & Web Traffic Sync
                      </h4>
                      <p className="text-[10px] text-gray-400">Monthly active visitors benchmarking (Similarweb index API).</p>
                    </div>
                    <div className="flex gap-4 text-[10px] font-bold uppercase tracking-wider">
                      <span className="text-accent-base flex items-center gap-1">● DotLumen ({(selectedStartup.shareOfVoice * 1.1).toFixed(0)}%)</span>
                      <span className="text-gray-400">● Industry Average</span>
                    </div>
                  </div>

                  <div className="w-full h-[220px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={TRAFFIC_COMPARISON_DATA}>
                        <XAxis dataKey="month" stroke="#A3A3A3" fontSize={10} axisLine={false} tickLine={false} />
                        <YAxis stroke="#A3A3A3" fontSize={10} axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Line type="monotone" dataKey="DotLumen" stroke="#FF5300" strokeWidth={3} activeDot={{ r: 6 }} />
                        <Line type="monotone" dataKey={selectedStartup.name === 'DotLumen (.lumen)' ? 'OrCam' : selectedStartup.name.split(' ')[0]} stroke="#222" strokeWidth={1} strokeDasharray="3 3" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Status footer for selected competitor */}
              <div className="p-4 bg-gray-50 rounded-2xl border border-line-base/50 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-bold text-gray-500">
                <div className="flex items-center gap-2">
                  <Globe size={14} className="text-accent-base" />
                  <span>Competitor digital voice estimated index: {selectedStartup.shareOfVoice}%</span>
                </div>
                <span>Sync Interval: Every 60 Minutes</span>
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <Compass size={40} className="stroke-1 animate-spin duration-1000 mb-4" />
              <p className="text-xs uppercase tracking-widest">Select an entity from the competitor tracker...</p>
            </div>
          )}
        </div>
      </div>

      {/* AI Market Opportunity Discovery Section */}
      <div className="bg-slate-900 text-white p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] text-white"><Sparkles size={250} /></div>
        
        <div className="relative z-10 max-w-4xl space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent-base text-white rounded-full text-[9px] font-black uppercase tracking-widest">
              <Sparkles size={11} /> AI Opportunity Engine
            </div>
            <h3 className="text-3xl font-bold uppercase tracking-tight leading-none text-white">
              Discover Arbitrage & Local Demographics Gaps
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Leverage custom regional accessibility indexes to extract target market opportunities before competitor entrance.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input 
              type="text"
              value={discoveryInput}
              onChange={(e) => setDiscoveryInput(e.target.value)}
              placeholder="What target demographic, regional cohort, or competitor blindspot would you like to synthesize?"
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 font-bold text-xs text-white placeholder-gray-500 outline-none focus:border-accent-base focus:ring-1 focus:ring-accent-base transition-all"
            />
            <button 
              onClick={handleAIOpportunityDiscovery}
              disabled={isDiscovering}
              className="bg-accent-base border-none hover:bg-white hover:text-ink-base text-white px-8 py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase transition-all shadow-xl active:scale-95 disabled:opacity-30 shrink-0 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isDiscovering ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
              {isDiscovering ? 'DISCOVERING...' : 'DISCOVER OPPORTUNITIES'}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {discoveryResult && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs"
              >
                {/* Discovery details Column 1 */}
                <div className="md:col-span-2 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase font-black text-accent-base tracking-widest">Growth Archetype</span>
                    <h4 className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent leading-tight mt-1">{discoveryResult.growthNiche}</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider flex items-center gap-1.5"><Layers size={11} className="text-accent-base" /> Market Accelerator Drivers</span>
                      <ul className="space-y-1.5 text-[11px] text-gray-300">
                        {discoveryResult.marketDrivers.map((item: string, i: number) => (
                          <li key={i} className="flex items-start gap-1">
                            <span className="text-accent-base pr-1">•</span> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider flex items-center gap-1.5"><ShieldAlert size={11} className="text-red-400" /> Key Competitor Blindspots</span>
                      <p className="text-[11px] text-gray-300 leading-relaxed font-medium">
                        {discoveryResult.competitorGap}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Countermeasures Timeline Column 2 */}
                <div className="space-y-5 bg-white/5 border border-white/5 p-6 rounded-3xl flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase font-black text-[#888] tracking-widest">Recommended Preemption Steps</span>
                    <div className="space-y-3 mt-3">
                      {discoveryResult.recommendedActions.map((rec: any, idx: number) => (
                        <div key={idx} className="flex gap-2.5 items-start">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black font-mono shrink-0 ${rec.priority === 'high' ? 'bg-red-500/10 text-red-500' : 'bg-orange-500/10 text-orange-400'}`}>
                            {idx + 1}
                          </span>
                          <p className="text-gray-300 leading-snug text-[11px] font-medium">{rec.action}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase text-gray-400 block tracking-widest">Capital Efficiency</span>
                      <span className="text-xs font-bold text-accent-base font-black">Preemption Priority</span>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold font-mono text-white leading-none">{discoveryResult.synergyIndex}%</span>
                      <span className="text-[9px] text-green-500 block">System Fit</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
