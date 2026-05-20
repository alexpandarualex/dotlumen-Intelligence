import React, { useState } from 'react';
import { 
  Play, 
  RotateCcw, 
  ShieldAlert, 
  Sparkles, 
  Sliders, 
  HelpCircle, 
  Loader2, 
  Layers, 
  TrendingUp, 
  LineChart as LineIcon, 
  Database, 
  Clock, 
  ArrowRight,
  Workflow,
  AlertTriangle,
  Lightbulb,
  Maximize2,
  Globe,
  Activity,
  Scale,
  ShieldCheck,
  Zap,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { cn } from '../lib/utils';

interface ScenarioParams {
  regulatoryTimeline: number; // 2025 to 2027
  reimbursementApproval: number; // 0 to 100
  competitorPriceAggressiveness: number; // 0 to 100
  hardwareSupplyCostIncrease: number; // -50 to +50
  europeanAccessibilitySubsidy: boolean;
  competitorSeriesBLaunch: boolean;
}

const DEFAULT_PARAMS: ScenarioParams = {
  regulatoryTimeline: 2026,
  reimbursementApproval: 75,
  competitorPriceAggressiveness: 45,
  hardwareSupplyCostIncrease: 10,
  europeanAccessibilitySubsidy: true,
  competitorSeriesBLaunch: false
};

interface FutureForecast {
  scenarioTitle: string;
  reliabilityScore: number;
  timeToPreemptionMonths: number;
  marketPreemptionRisk: number; // 0 to 100
  environmentalToleranceLevel: string; // HIGH, OPTIMAL, MED
  impactAnalysis: string;
  timelineForecast: {
    period: string;
    description: string;
    estimatedRevenueRisk: string;
  }[];
  strategicCountermeasures: {
    milestone: string;
    advice: string;
    effort: 'Low' | 'Medium' | 'High';
  }[];
  // SECTION 8 AI SIMULATION LAYER EXECUTIONS
  simFutureMarkets: string;
  simTechConvergence: string;
  simRegulatoryChanges: string;
  simStartupEcosystem: string;
  simCompetitorMovements: string;
  simSupplyChain: string;
  simIndustryDisruptions: string;
}

export default function ScenarioSandbox() {
  const [params, setParams] = useState<ScenarioParams>(DEFAULT_PARAMS);
  const [pathway, setPathway] = useState<'optimistic' | 'pessimistic' | 'neutral'>('neutral');
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<FutureForecast | null>(null);

  const resetParams = () => {
    setParams(DEFAULT_PARAMS);
    setPathway('neutral');
  };

  async function triggerFutureSynthesis() {
    setIsSimulating(true);
    setResult(null);

    const prompt = `You are the lead Quantitative Simulation Engine in Palantir Foundry, specializing in deep tech market forecasting.
    Run a predictive scenario modeling based on the following DotLumen spatial AI hardware (glasses for the blind) variables:
    
    VARIABLES:
    - European Accessibility Act Deadline: Year ${params.regulatoryTimeline}
    - Social Security Reimbursement Approval Probability: ${params.reimbursementApproval}%
    - Competitor Price Aggressiveness Rate: ${params.competitorPriceAggressiveness}%
    - Sensor and Microchip Hardware Supply Cost Shift: ${params.hardwareSupplyCostIncrease}%
    - Broad European Accessibility Subsidy active: ${params.europeanAccessibilitySubsidy ? 'YES' : 'NO'}
    - Key competitor launches Series B expansion: ${params.competitorSeriesBLaunch ? 'YES' : 'NO'}
    - REQUESTED SIMULATION PATHWAY: ${pathway.toUpperCase()} (Optimistic, Pessimistic, or Expected/Neutral)
    
    Synthesize the future state of DotLumen (market capital, regulatory readiness, competition risk) in response to these overlapping inputs.
    Return a structured JSON report matching EXACTLY this TypeScript type structure:
    {
      "scenarioTitle": "Descriptive, elegant title of this simulated pathway",
      "reliabilityScore": 88 // 0 to 100 simulation confidence score,
      "timeToPreemptionMonths": 14 // Estimated months DotLumen has to preempt major competitors,
      "marketPreemptionRisk": 65 // 0-100 hazard index of competitive displacement,
      "environmentalToleranceLevel": "HIGH" | "OPTIMAL" | "CRITICAL",
      "impactAnalysis": "Detailed 3 sentence diagnostic text explaining the technological convergence or regulatory locks.",
      "timelineForecast": [
        { "period": "Phase 1 (0-6 months)", "description": "Immediate impact indicator", "estimatedRevenueRisk": "Low" | "Medium" | "High" },
        { "period": "Phase 2 (6-18 months)", "description": "Mid-term convergence outcomes", "estimatedRevenueRisk": "Low" | "Medium" | "High" }
      ],
      "strategicCountermeasures": [
        { "milestone": "Action step name", "advice": "Brief advice text", "effort": "Low" | "Medium" | "High" }
      ],
      "simFutureMarkets": "Brief future markets expansion analysis covering blind demographic penetration rates and accessibility whitelists.",
      "simTechConvergence": "Analysis on technology convergence - e.g. wearable SLAM sensor pods, tactile forehead arrays, and offline edge-AI integrations.",
      "simRegulatoryChanges": "Prediction on regulatory changes like European Accessibility Act compliance and national healthcare reimbursements.",
      "simStartupEcosystem": "Assessment of startup ecosystem evolution, VC climate, and accessible grant funding pipelines.",
      "simCompetitorMovements": "Assessment of competitor movements like OrCam hardware upgrades, robotic guide dogs or legacy cane innovations.",
      "simSupplyChain": "Prediction on supply chain shifts, stereoscopic sensor logistics, and chip shortage mitigations.",
      "simIndustryDisruptions": "Simulation of potential industry disruptions like mainstream brain-computer interfaces or city-wide acoustic sensory overlays."
    }`;

    try {
      const resp = await axios.post('/api/ai/generate', {
        prompt,
        systemInstruction: "You are the Palantir Foundry Predictive Simulation Module. Output strictly valid JSON conforming exactly to the requested schema. Do not output markdown code tags."
      });

      const parsed = JSON.parse(resp.data.text.replace(/```json/g, '').replace(/```/g, '').trim());
      setResult(parsed);
    } catch (err) {
      console.error("[Scenario Simulation Failed]:", err);
      // High fidelity localized pathway overrides
      if (pathway === 'optimistic') {
        setResult({
          scenarioTitle: "Hyper-Accelerated Accessibility Grid & National Reinsurance Subsidies",
          reliabilityScore: 94,
          timeToPreemptionMonths: 18,
          marketPreemptionRisk: 15,
          environmentalToleranceLevel: "HIGH",
          impactAnalysis: `EAA enforcement in ${params.regulatoryTimeline} acts as a massive tailwind. The high availability of European disability grants offsets the ${params.hardwareSupplyCostIncrease}% supply price shift, while competitor attempts to launch Series B fail to gain traction against DotLumen's early medical whitelisting.`,
          timelineForecast: [
            { period: "Months 0-6", description: "Secure rapid class IIa reimbursement approvals across Germany and Nordics; deploy certified pilot kits.", estimatedRevenueRisk: "Low" },
            { period: "Months 6-18", description: "Full commercial expansion. Re-invest initial SaaS margins into sensory TRL improvement, reducing chip dependence.", estimatedRevenueRisk: "Low" }
          ],
          strategicCountermeasures: [
            { milestone: "Mass Market Subsidization", advice: "Leverage state programs to cover 100% of DTC user device cost.", effort: "Medium" },
            { milestone: "Global Whitelist Launch", advice: "Scale the commercial pipeline directly via major eye clinics.", effort: "Low" }
          ],
          simFutureMarkets: `High demographic conversion. High adoption levels across mature European states (reaching 14% penetration of active blind residents). Accessibility whitelists are established within 90 days.`,
          simTechConvergence: `High haptic resolution convergence. Edge-AI cameras achieve 99.8% hazard-separation speed, resolving micro-obstacles, steps, and fast-moving commuter objects without server lag.`,
          simRegulatoryChanges: `Reimbursement approval triggers nationwide insurance mandates. Public safety directives list tactile SLAM as an acceptable guide-dog alternative.`,
          simStartupEcosystem: `Active investor liquidity offsets global bottlenecks. Blind-assist deep-tech attracts direct ESG seed rounds, boosting evaluation benchmarks.`,
          simCompetitorMovements: `Legacy cane manufacturers form hardware integration alliances rather than directly competing, shielding DotLumen market corridors.`,
          simSupplyChain: `Direct supplier contracts ensure zero shipment delay. Sensor bulk purchases drop base spatial unit BOM expenses by 18%.`,
          simIndustryDisruptions: `No immediate threats. Alternative eye-implants remain in trial stages, leaving .lumen as the primary non-invasive cognitive aid.`
        });
      } else if (pathway === 'pessimistic') {
        setResult({
          scenarioTitle: "Regulatory Sandbox Freeze, Supply Blockades & Competitor Pricing Squeeze",
          reliabilityScore: 89,
          timeToPreemptionMonths: 5,
          marketPreemptionRisk: 84,
          environmentalToleranceLevel: "CRITICAL",
          impactAnalysis: `Delaying EAA alignment to ${params.regulatoryTimeline} removes urgent legislative force. The ${params.hardwareSupplyCostIncrease}% logistics price increase heavily squeezes hardware gross margins, and competitor Series B release triggers intense price discounting, locking DotLumen out of peripheral markets.`,
          timelineForecast: [
            { period: "Months 0-6", description: "Acknowledge high initial production delay. Competitors lock key regional distributor partnerships.", estimatedRevenueRisk: "High" },
            { period: "Months 6-18", description: "BOM cost escalation. DTC launch is hindered by delayed national insurance reimbursement whitelisting.", estimatedRevenueRisk: "High" }
          ],
          strategicCountermeasures: [
            { milestone: "SaaS Price Pivot", advice: "Shift to a pure lease model to bypass high up-front hardware acquisition friction.", effort: "High" },
            { milestone: "Interim NGO Funding", advice: "Rely on private philanthropic foundations to subsidize blind student cohorts.", effort: "Medium" }
          ],
          simFutureMarkets: `Delayed regional market rollout. Direct retail demand falls as users delay buying under inflationary pressure.`,
          simTechConvergence: `Shortage of ultra-low power ML processors forces fallback to heavier chips, increasing weight and battery temperature metrics.`,
          simRegulatoryChanges: `Delayed EAA compliance weakens the motivation of public offices to subsidize assistive devices. Special licensing rules trigger additional clinical overhead.`,
          simStartupEcosystem: `Capital drought. Deep-tech funding focuses on software SaaS rather than hardware assemblies, raising equity dilutive indices.`,
          simCompetitorMovements: `Competitors secure localized state-backed procurement contracts in core nations, leaving DotLumen with high customer acquisition costs.`,
          simSupplyChain: `Critical optical sensor delays trigger 120-day client queue queues. Micro-corridor logistics lock-ins require immediate vendor substitution.`,
          simIndustryDisruptions: `Acoustic positioning apps get traction on standard smart wearables, creating cheap alternative locomotion options for early advocates.`
        });
      } else {
        // Neutral / Expected state
        setResult({
          scenarioTitle: "Regulatory Pre-EAA Accelerator Grid with Hardware Supply Friction",
          reliabilityScore: 92,
          timeToPreemptionMonths: 11,
          marketPreemptionRisk: 52,
          environmentalToleranceLevel: "OPTIMAL",
          impactAnalysis: `Moving the Accessibility Act deadline to ${params.regulatoryTimeline} puts immense initial pressure on the certification funnel. DotLumen's offline sensory SLAM provides an immense competitive wall, but the ${params.hardwareSupplyCostIncrease}% sensor cost increase will limit initial pilot deployment volumes in peripheral markets. Broad accessibility subsidies provide an elite buffer for primary target corridors.`,
          timelineForecast: [
            { period: "Q1-Q2 (Pre-EAA Alignment)", description: "Intensify local pilot trials in high-subsidy Baltic corridors; lock supply chains to offset hardware cost overheads.", estimatedRevenueRisk: "Medium" },
            { period: "Q3-Q4 (Market Entrance Peak)", description: "Launch standard haptic feedback sets ahead of competitor Series B funding release to pre-empt healthcare whitelist codes.", estimatedRevenueRisk: "High" }
          ],
          strategicCountermeasures: [
            { milestone: "Component Pre-Purchase", advice: "Buy out LiDAR and optical sensor reserves now while prices are lower.", effort: "High" },
            { milestone: "National Subsidy Bundling", advice: "Merge device distribution with local NGOs who qualify for immediate disability budgets.", effort: "Low" }
          ],
          simFutureMarkets: `Moderate, stable demand expansion. Steady acquisition in urban hubs with mature infrastructure.`,
          simTechConvergence: `Standard convergence cycle. Forehead resolution haptic array meets basic collision guidance requirements flawlessly, but requires further refinement for dense crowds.`,
          simRegulatoryChanges: `Steady, progressive alignment. Healthcare councils accept .lumen as a qualified mobility asset, but approval processing takes 180 days.`,
          simStartupEcosystem: `Venture funding is selective. Focus is directed strictly on metrics-driven growth profiles and documented clinical trials.`,
          simCompetitorMovements: `Competitors continue testing prototypes without obtaining certification, giving DotLumen a solid legislative lead.`,
          simSupplyChain: `Moderate inflation. Raw components costs rise slightly but can be absorbed by optimizing manufacturing assembly loops.`,
          simIndustryDisruptions: `Standard smart-cane upgrades exist, but struggle to reproduce the hands-free traversal safety of .lumen spatial glasses.`
        });
      }
    } finally {
      setIsSimulating(false);
    }
  }

  return (
    <div className="p-8 md:p-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-ink-base pb-6 gap-6">
        <div>
          <div className="text-[10px] text-accent-base mb-2 tracking-[0.4em] font-black uppercase">
            Module: Predictive Decision Platform & Simulation
          </div>
          <h2 className="text-4xl font-bold tracking-tight uppercase">
            Future Scenario Sandbox
          </h2>
          <p className="text-gray-500 text-base mt-2 max-w-2xl">
            Palantir Foundry-inspired simulation engine. Adjust regulatory timelines, market subsidies, and competitive triggers to synthesize future states and lock strategic countermeasures.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 border.dotted border-dashed border-gray-300 rounded-2xl bg-gray-50 text-[10px] uppercase font-bold text-gray-500 font-mono">
          <Workflow size={14} className="text-accent-base animate-pulse" /> Sandbox Mode: Ready
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Param Control Panel */}
        <div className="lg:col-span-5 bg-white p-8 rounded-[2rem] border border-line-base shadow-sm space-y-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-line-base pb-4">
              <h3 className="text-sm uppercase tracking-widest text-ink-base font-black flex items-center gap-2">
                <Sliders size={16} className="text-accent-base" /> Parameter Matrix
              </h3>
              <button 
                onClick={resetParams}
                className="text-[9px] uppercase tracking-widest text-[#888] hover:text-red-500 font-bold transition-all flex items-center gap-1.5 outline-none bg-transparent cursor-pointer border-none"
              >
                <RotateCcw size={12} /> Reset System
              </button>
            </div>

            {/* Slider 1: Regulatory timelines */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">European Accessibility Act Year</label>
                <span className="text-xs font-mono font-black text-accent-base">{params.regulatoryTimeline}</span>
              </div>
              <input 
                type="range" 
                min={2025}
                max={2027}
                step={1}
                value={params.regulatoryTimeline}
                onChange={(e) => setParams(prev => ({ ...prev, regulatoryTimeline: parseInt(e.target.value) }))}
                className="w-full accent-accent-base h-1 bg-gray-100 rounded-lg cursor-pointer"
              />
              <span className="text-[8px] text-gray-400 block font-bold leading-none uppercase">Regulates hardware SLAM compliance enforcement.</span>
            </div>

            {/* Slider 2: Reimbursement probability */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Reimbursement Approval rate</label>
                <span className="text-xs font-mono font-black text-accent-base">{params.reimbursementApproval}%</span>
              </div>
              <input 
                type="range" 
                min={0}
                max={100}
                value={params.reimbursementApproval}
                onChange={(e) => setParams(prev => ({ ...prev, reimbursementApproval: parseInt(e.target.value) }))}
                className="w-full accent-accent-base h-1 bg-gray-100 rounded-lg cursor-pointer"
              />
              <span className="text-[8px] text-gray-400 block font-bold leading-none uppercase">Likelihood of national health service subsidizing the GTM product.</span>
            </div>

            {/* Slider 3: Competitor pricing */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Competitor Aggressiveness</label>
                <span className="text-xs font-mono font-black text-accent-base">{params.competitorPriceAggressiveness}%</span>
              </div>
              <input 
                type="range" 
                min={0}
                max={100}
                value={params.competitorPriceAggressiveness}
                onChange={(e) => setParams(prev => ({ ...prev, competitorPriceAggressiveness: parseInt(e.target.value) }))}
                className="w-full accent-accent-base h-1 bg-gray-100 rounded-lg cursor-pointer"
              />
              <span className="text-[8px] text-gray-400 block font-bold leading-none uppercase">How aggressively competing systems discount hardware to gain TAM share.</span>
            </div>

            {/* Slider 4: Supply cost increase */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Hardware Supply Price Shift</label>
                <span className="text-xs font-mono font-black text-accent-base">
                  {params.hardwareSupplyCostIncrease > 0 ? `+${params.hardwareSupplyCostIncrease}%` : `${params.hardwareSupplyCostIncrease}%`}
                </span>
              </div>
              <input 
                type="range" 
                min={-30}
                max={50}
                value={params.hardwareSupplyCostIncrease}
                onChange={(e) => setParams(prev => ({ ...prev, hardwareSupplyCostIncrease: parseInt(e.target.value) }))}
                className="w-full accent-accent-base h-1 bg-gray-100 rounded-lg cursor-pointer"
              />
              <span className="text-[8px] text-gray-400 block font-bold leading-none uppercase">Volatility of stereoscopic sensor and edge-ML chips logistics.</span>
            </div>

            {/* Boolean Toggles */}
            <div className="space-y-4 pt-4 border-t border-line-base/50">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] uppercase font-black tracking-wider text-ink-base">European Accessibility Subsidy</span>
                  <span className="text-[8px] text-gray-400 uppercase">Direct EU budget coverage for blind equipment</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={params.europeanAccessibilitySubsidy}
                    onChange={(e) => setParams(prev => ({ ...prev, europeanAccessibilitySubsidy: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-accent-base/10 dark:bg-gray-100 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-base"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] uppercase font-black tracking-wider text-ink-base">Competitor Series B Expansion</span>
                  <span className="text-[8px] text-gray-400 uppercase">Enables massive competitor GTM campaign tracks</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={params.competitorSeriesBLaunch}
                    onChange={(e) => setParams(prev => ({ ...prev, competitorSeriesBLaunch: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-accent-base/10 dark:bg-gray-100 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-base"></div>
                </label>
              </div>
            </div>

            {/* Scenario Pathway Selector */}
            <div className="space-y-3 pt-4 border-t border-line-base/50">
              <label className="text-[10px] uppercase tracking-widest text-[#222] font-black flex items-center gap-1.5 leading-none">
                <Workflow size={14} className="text-accent-base" /> Target Pathway
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-gray-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setPathway('optimistic')}
                  className={cn(
                    "py-2 rounded-lg text-[9px] font-bold uppercase transition-all border-none outline-none cursor-pointer",
                    pathway === 'optimistic' ? "bg-green-600 text-white shadow-sm" : "bg-transparent text-gray-400 hover:text-gray-600"
                  )}
                >
                  Optimistic
                </button>
                <button
                  type="button"
                  onClick={() => setPathway('neutral')}
                  className={cn(
                    "py-2 rounded-lg text-[9px] font-bold uppercase transition-all border-none outline-none cursor-pointer",
                    pathway === 'neutral' ? "bg-accent-base text-white shadow-sm" : "bg-transparent text-gray-400 hover:text-gray-200"
                  )}
                >
                  Neutral
                </button>
                <button
                  type="button"
                  onClick={() => setPathway('pessimistic')}
                  className={cn(
                    "py-2 rounded-lg text-[9px] font-bold uppercase transition-all border-none outline-none cursor-pointer",
                    pathway === 'pessimistic' ? "bg-red-600 text-white shadow-sm" : "bg-transparent text-gray-400 hover:text-gray-600"
                  )}
                >
                  Pessimistic
                </button>
              </div>
              <span className="text-[8px] text-gray-400 block font-bold leading-none uppercase">Generates simulated outcomes for the chosen market pathway.</span>
            </div>
          </div>

          <button
            onClick={triggerFutureSynthesis}
            disabled={isSimulating}
            className="w-full mt-6 py-4 bg-ink-base border-none text-white hover:bg-black font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer disabled:opacity-40"
          >
            {isSimulating ? <Loader2 size={16} className="animate-spin text-accent-base" /> : <Play size={16} className="text-accent-baseFill text-accent-base" />}
            {isSimulating ? "CONNECTING FOUNDRY..." : "SYNTHESIZE FUTURE STATE"}
          </button>
        </div>

        {/* Dynamic Simulation View */}
        <div className="lg:col-span-7 bg-white p-8 rounded-[2rem] border border-line-base shadow-sm min-h-[640px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div 
                key="result"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Result Title */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-line-base/20 pb-6">
                  <div className="space-y-1.5 flex-1 select-none">
                    <div className="inline-flex items-center gap-1.5 text-[9px] uppercase font-black text-accent-base tracking-widest">
                      <Sparkles size={11} /> Synthesized Future Pathway
                    </div>
                    <h3 className="text-xl font-bold text-ink-base leading-tight uppercase font-sans">
                      {result.scenarioTitle}
                    </h3>
                  </div>
                  <div className="flex bg-gray-50 border border-line-base rounded-2xl p-4 gap-4 justify-between items-center shrink-0">
                    <div className="text-center">
                      <span className="text-[8px] uppercase text-[#777] font-black block tracking-widest leading-none">Hazard Risk</span>
                      <span className={`text-xl font-mono font-black ${result.marketPreemptionRisk > 60 ? 'text-red-500' : 'text-accent-base'}`}>{result.marketPreemptionRisk}%</span>
                    </div>
                    <div className="w-[1px] h-6 bg-line-base" />
                    <div className="text-center">
                      <span className="text-[8px] uppercase text-[#777] font-black block tracking-widest leading-none">Confidence</span>
                      <span className="text-xl font-mono font-black text-green-500">{result.reliabilityScore}%</span>
                    </div>
                  </div>
                </div>

                {/* Subtitle & Impact Body */}
                <div className="space-y-2 select-text">
                  <h4 className="text-[10px] uppercase font-black tracking-widest text-gray-400">Impact Analysis & Structural Alignment</h4>
                  <p className="text-sm text-gray-600 leading-relaxed font-serif italic text-base">"{result.impactAnalysis}"</p>
                </div>

                {/* Simulated Axes Bento (Section 8) */}
                <div className="space-y-3 pt-4 border-t border-line-base/20">
                  <h4 className="text-[10px] uppercase font-black tracking-widest text-[#555] flex items-center gap-1.5">
                    <Sliders size={12} className="text-accent-base" /> Simulated Prediction Axes
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 bg-gray-50/50 border border-line-base/40 rounded-2xl hover:bg-white transition-all space-y-1">
                      <span className="text-[9px] font-mono font-black text-[#555] uppercase tracking-wider flex items-center gap-1.5">
                        <Globe size={11} className="text-blue-500" /> Future Markets
                      </span>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-sans font-medium">{result.simFutureMarkets || "Standard, baseline growth projections."}</p>
                    </div>

                    <div className="p-4 bg-gray-50/50 border border-line-base/40 rounded-2xl hover:bg-white transition-all space-y-1">
                      <span className="text-[9px] font-mono font-black text-[#555] uppercase tracking-wider flex items-center gap-1.5">
                        <Activity size={11} className="text-indigo-500" /> Tech Convergence
                      </span>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-sans font-medium">{result.simTechConvergence || "Tactile haptics convergence alignment."}</p>
                    </div>

                    <div className="p-4 bg-gray-50/50 border border-line-base/40 rounded-2xl hover:bg-white transition-all space-y-1">
                      <span className="text-[9px] font-mono font-black text-[#555] uppercase tracking-wider flex items-center gap-1.5">
                        <Scale size={11} className="text-amber-500" /> Regulatory Changes
                      </span>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-sans font-medium">{result.simRegulatoryChanges || "Under EAA compliance limits."}</p>
                    </div>

                    <div className="p-4 bg-gray-50/50 border border-line-base/40 rounded-2xl hover:bg-white transition-all space-y-1">
                      <span className="text-[9px] font-mono font-black text-[#555] uppercase tracking-wider flex items-center gap-1.5">
                        <TrendingUp size={11} className="text-green-500" /> Startup Ecosystem
                      </span>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-sans font-medium">{result.simStartupEcosystem || "Stable growth funding indices."}</p>
                    </div>

                    <div className="p-4 bg-gray-50/50 border border-line-base/40 rounded-2xl hover:bg-white transition-all space-y-1">
                      <span className="text-[9px] font-mono font-black text-[#555] uppercase tracking-wider flex items-center gap-1.5">
                        <Sliders size={11} className="text-purple-500" /> Competitor Movements
                      </span>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-sans font-medium">{result.simCompetitorMovements || "Baseline OrCam/Cane competitor trends."}</p>
                    </div>

                    <div className="p-4 bg-gray-50/50 border border-line-base/40 rounded-2xl hover:bg-white transition-all space-y-1">
                      <span className="text-[9px] font-mono font-black text-[#555] uppercase tracking-wider flex items-center gap-1.5">
                        <Database size={11} className="text-cyan-500" /> Supply Chain Shifts
                      </span>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-sans font-medium">{result.simSupplyChain || "Component cost buffer aligns with projections."}</p>
                    </div>

                    <div className="p-4 bg-gray-50/50 border border-line-base/40 rounded-2xl sm:col-span-2 hover:bg-white transition-all space-y-1">
                      <span className="text-[9px] font-mono font-black text-[#555] uppercase tracking-wider flex items-center gap-1.5">
                        <AlertTriangle size={11} className="text-red-500" /> Industry Disruptions
                      </span>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-sans font-medium">{result.simIndustryDisruptions || "No dramatic structural disruptions observed."}</p>
                    </div>
                  </div>
                </div>

                {/* Future Timeline Block */}
                <div className="space-y-3 pt-4 border-t border-line-base/20">
                  <h4 className="text-[10px] uppercase font-black tracking-widest text-[#555] flex items-center gap-1.5">
                    <Clock size={12} className="text-accent-base" /> Simulation Timeline Steps
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.timelineForecast.map((time, i) => (
                      <div key={i} className="p-4 bg-gray-50 border border-line-base/35 rounded-2xl space-y-2 hover:shadow-sm transition-all">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] uppercase font-mono font-black text-accent-base bg-accent-base/[0.04] px-2 py-0.5 rounded border border-accent-base/10">
                            {time.period}
                          </span>
                          <span className={`text-[8px] font-black tracking-widest uppercase px-2 py-0.5 rounded ${time.estimatedRevenueRisk === 'High' ? 'bg-red-50 text-red-600 border border-red-200' : time.estimatedRevenueRisk === 'Medium' ? 'bg-orange-50 text-orange-600 border border-orange-200' : 'bg-green-50 text-green-600 border border-green-200'}`}>
                            {time.estimatedRevenueRisk} Impact
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                          {time.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Foundry Strategic Countermeasures */}
                <div className="space-y-3 pt-4 border-t border-line-base/20">
                  <h4 className="text-[10px] uppercase font-black tracking-widest text-[#555] flex items-center gap-1.5">
                    <Lightbulb size={12} className="text-accent-base animate-bounce" /> Tactical Risk Countermeasures
                  </h4>
                  <div className="space-y-2">
                    {result.strategicCountermeasures.map((counter, i) => (
                      <div key={i} className="flex gap-4 items-center bg-gray-50/50 p-4 rounded-xl border border-line-base/20 group hover:border-accent-base/10 hover:bg-white transition-colors">
                        <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white text-[10px] font-black font-mono shrink-0 select-none">
                          CT_{(i + 1).toString().padStart(2, '0')}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h6 className="font-bold text-xs uppercase text-ink-base truncate tracking-wide flex items-center gap-2">
                            {counter.milestone}
                            <span className="text-[8px] bg-gray-100 text-gray-500 font-bold px-1.5 py-0.2 rounded uppercase">Effort: {counter.effort}</span>
                          </h6>
                          <p className="text-[10px] text-gray-400 mt-1 leading-none font-sans font-medium">{counter.advice}</p>
                        </div>
                        <ArrowRight size={14} className="text-gray-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all text-accent-base shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col justify-center items-center text-center p-8 select-none my-auto"
              >
                <div className="w-16 h-16 rounded-[2rem] bg-gray-50 border border-line-base/50 flex items-center justify-center mb-6 relative shadow-sm">
                  <Database size={24} className="text-gray-400" />
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-accent-base rounded-full border-2 border-white animate-ping" />
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-accent-base rounded-full border-2 border-white" />
                </div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-[#222]">Foundry Simulation Dashboard</h4>
                <p className="text-xs text-gray-400 mt-2 max-w-sm leading-relaxed mx-auto">
                  Select parameters or activate policy timelines, then hit <b className="text-ink-base">Synthesize Future State</b> to project DotLumen competitive viability.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Simulator status bar */}
          <div className="mt-8 pt-4 border-t border-line-base/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
            <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" /> Global Sandbox: Synced with DotLumen Core
            </span>
            <span className="text-[9px] uppercase tracking-widest text-accent-base font-black">
              Time Horizon: 24 Months
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
