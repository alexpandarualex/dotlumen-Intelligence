import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Network, 
  Database, 
  Cpu, 
  Activity, 
  Share2, 
  Target, 
  Plus, 
  Search, 
  Sliders, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Brain,
  Zap,
  Flame,
  Globe,
  Sparkles,
  Link as LinkIcon,
  Trash2,
  ChevronRight,
  Info,
  Layers,
  Award,
  BookOpen,
  GraduationCap,
  Building,
  Package,
  User,
  DollarSign,
  ShieldAlert,
  Gem,
  CheckCircle2,
  TrendingUp,
  RotateCw,
  Eye,
  Settings2,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import * as d3 from 'd3';

// 15 Entity Types as specified
type EntityType = 
  | 'Company' 
  | 'Patent' 
  | 'Product' 
  | 'Technology' 
  | 'Researcher' 
  | 'Founder' 
  | 'Investor' 
  | 'Industry' 
  | 'Material' 
  | 'Disease' 
  | 'Regulation' 
  | 'Funding Round' 
  | 'Acquisition' 
  | 'Competitor' 
  | 'Scientific Concept';

// 14 Relationship Types as specified
type RelationshipType =
  | 'owns'
  | 'competes_with'
  | 'cites'
  | 'invests_in'
  | 'acquires'
  | 'develops'
  | 'licenses'
  | 'partners_with'
  | 'manufactures'
  | 'replaces'
  | 'disrupts'
  | 'overlaps_with'
  | 'enables'
  | 'depends_on';

interface GraphNode extends d3.SimulationNodeDatum {
  id: string;
  label: string;
  type: EntityType;
  status: 'stable' | 'emerging' | 'critical' | 'unstable';
  description: string;
  category: string;
}

interface GraphLink extends d3.SimulationLinkDatum<GraphNode> {
  source: string | GraphNode;
  target: string | GraphNode;
  relationship: RelationshipType;
}

const ENTITY_TYPEMAP: Record<EntityType, { icon: any; color: string; bg: string; border: string }> = {
  'Company': { icon: Building, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)', border: 'rgba(59, 130, 246, 0.4)' },
  'Patent': { icon: Award, color: '#FF5300', bg: 'rgba(255, 83, 0, 0.15)', border: 'rgba(255, 83, 0, 0.4)' },
  'Product': { icon: Package, color: '#a855f7', bg: 'rgba(168, 85, 247, 0.15)', border: 'rgba(168, 85, 247, 0.4)' },
  'Technology': { icon: Cpu, color: '#eab308', bg: 'rgba(234, 179, 8, 0.15)', border: 'rgba(234, 179, 8, 0.4)' },
  'Researcher': { icon: GraduationCap, color: '#14b8a6', bg: 'rgba(20, 184, 166, 0.15)', border: 'rgba(20, 184, 166, 0.4)' },
  'Founder': { icon: User, color: '#ec4899', bg: 'rgba(236, 72, 153, 0.15)', border: 'rgba(236, 72, 153, 0.4)' },
  'Investor': { icon: DollarSign, color: '#22c55e', bg: 'rgba(34, 197, 150, 0.15)', border: 'rgba(34, 197, 150, 0.4)' },
  'Industry': { icon: Globe, color: '#6366f1', bg: 'rgba(99, 102, 241, 0.15)', border: 'rgba(99, 102, 241, 0.4)' },
  'Material': { icon: Gem, color: '#f97316', bg: 'rgba(249, 115, 22, 0.15)', border: 'rgba(249, 115, 22, 0.4)' },
  'Disease': { icon: ShieldAlert, color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', border: 'rgba(239, 68, 68, 0.4)' },
  'Regulation': { icon: Sliders, color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.15)', border: 'rgba(148, 163, 184, 0.4)' },
  'Funding Round': { icon: TrendingUp, color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.4)' },
  'Acquisition': { icon: Share2, color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)', border: 'rgba(139, 92, 246, 0.4)' },
  'Competitor': { icon: Flame, color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.15)', border: 'rgba(244, 63, 94, 0.4)' },
  'Scientific Concept': { icon: Sparkles, color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.15)', border: 'rgba(6, 182, 212, 0.4)' }
};

const INITIAL_NODES: GraphNode[] = [
  { id: '1', label: 'Neuralink Corp', type: 'Company', status: 'stable', description: 'Pioneering implantable brain-machine interface devices.', category: 'Medical' },
  { id: '2', label: 'Implantable Electrodes US112', type: 'Patent', status: 'stable', description: 'Broad patent coverage on high-density thin-film neural thread arrays.', category: 'Intellectual Property' },
  { id: '3', label: 'Link Sensor v1', type: 'Product', status: 'emerging', description: 'First-generation high-bandwidth neural telemetry implant.', category: 'Assistive Devices' },
  { id: '4', label: 'Biocompatible Polymer', type: 'Material', status: 'stable', description: 'Ultra-flexible micro-electrode substrate layer to prevent immune response.', category: 'Physical Science' },
  { id: '5', label: 'Dr. Matthew Angle', type: 'Researcher', status: 'emerging', description: 'Senior bio-materials investigator leading brain-tissue interfacing.', category: 'Academic' },
  { id: '6', label: 'Mark Zuckerberg', type: 'Founder', status: 'stable', description: 'Co-founder of Meta Platforms, investing heavily in neural wearables.', category: 'Management' },
  { id: '7', label: 'Meta Reality Labs', type: 'Company', status: 'stable', description: 'Consumer electronics and spatial computing division of Meta.', category: 'Spatial Computing' },
  { id: '8', label: 'Orion AR Prototype', type: 'Product', status: 'emerging', description: 'True AR display prototype featuring direct retinal scanning holographic waveguides.', category: 'AR/VR Wearables' },
  { id: '9', label: 'Diffractive Waveguide US224', type: 'Patent', status: 'stable', description: 'Optical wave engineering patent enabling high luminance overlay.', category: 'Intellectual Property' },
  { id: '10', label: 'Graphene Phototransistor', type: 'Material', status: 'unstable', description: 'High electron mobility layer reducing sensory pipeline latency.', category: 'Physical Science' },
  { id: '11', label: 'Assistive Neuro-Glasses', type: 'Product', status: 'emerging', description: 'Navigational spatial glasses aiding blind visual pathfinding.', category: 'Assistive Devices' },
  { id: '12', label: 'FDA Prosthetic Act v4', type: 'Regulation', status: 'stable', description: 'Rigorous regulatory standards for active electronic tissue implants.', category: 'Legal' },
  { id: '13', label: 'Series B $250M', type: 'Funding Round', status: 'stable', description: 'Growth injection backing high-density precision bio-assembly lines.', category: 'Financial' },
  { id: '14', label: 'Lux Capital', type: 'Investor', status: 'stable', description: 'Vanguard physical sciences venture fund backing frontier tech builders.', category: 'Financial' },
  { id: '15', label: 'Apple Inc', type: 'Competitor', status: 'stable', description: 'Premium tech provider, expanding spatial compute and bio-biosensing.', category: 'Consumer Tech' },
  { id: '16', label: 'Parkinson\'s Pathogen', type: 'Disease', status: 'critical', description: 'Neurological degenerative illness triggered by abnormal protein deposits.', category: 'Medical' },
  { id: '17', label: 'Direct Retinal Injection', type: 'Scientific Concept', status: 'stable', description: 'Projecting high-contrast light directly onto the retina bypassing optical lens defects.', category: 'Optics' }
];

const INITIAL_LINKS: GraphLink[] = [
  { source: '1', target: '3', relationship: 'develops' },
  { source: '1', target: '15', relationship: 'competes_with' },
  { source: '3', target: '4', relationship: 'depends_on' },
  { source: '2', target: '3', relationship: 'enables' },
  { source: '5', target: '1', relationship: 'partners_with' },
  { source: '6', target: '7', relationship: 'owns' },
  { source: '7', target: '8', relationship: 'develops' },
  { source: '9', target: '8', relationship: 'enables' },
  { source: '8', target: '11', relationship: 'enables' },
  { source: '3', target: '11', relationship: 'overlaps_with' },
  { source: '3', target: '12', relationship: 'licenses' },
  { source: '14', target: '1', relationship: 'invests_in' },
  { source: '13', target: '1', relationship: 'invests_in' },
  { source: '3', target: '16', relationship: 'disrupts' },
  { source: '17', target: '8', relationship: 'enables' },
  { source: '10', target: '8', relationship: 'depends_on' }
];

export default function IntelligenceGraph() {
  const [nodes, setNodes] = useState<GraphNode[]>(INITIAL_NODES);
  const [links, setLinks] = useState<GraphLink[]>(INITIAL_LINKS);
  
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(INITIAL_NODES[0]);
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [isLinking, setIsLinking] = useState(false);
  const [connectingNode, setConnectingNode] = useState<GraphNode | null>(null);
  const [selectedRelationship, setSelectedRelationship] = useState<RelationshipType>('enables');

  // Drag and drop / Live connecting guides
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const simulationRef = useRef<d3.Simulation<GraphNode, any> | null>(null);

  // Interactive Capability State selectors
  const [activeAnalysisMode, setActiveAnalysisMode] = useState<'details' | 'hidden' | 'opportunity' | 'convergence' | 'reasoning' | 'simulation'>('hidden');

  // Zooom and Canvas State
  const [zoomTransform, setZoomTransform] = useState<d3.ZoomTransform>(d3.zoomIdentity);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Hidden Relationship Selector
  const [hiddenStart, setHiddenStart] = useState<string>('');
  const [hiddenEnd, setHiddenEnd] = useState<string>('');
  const [discoveredPath, setDiscoveredPath] = useState<string[]>([]);
  const [discoveredLog, setDiscoveredLog] = useState<string>('');

  // Opportunity recommendations
  const [opportunitys, setOpportunitys] = useState<any[]>([]);

  // Convergence parameters
  const [convergenceNodes, setConvergenceNodes] = useState<string[]>([]);
  const [convergenceReport, setConvergenceReport] = useState<any | null>(null);

  // Strategic reasoning flow
  const [premises, setPremises] = useState<string[]>([
    "Patent US112 controls thin-film neural micro-electrode density",
    "FDA regulatory hurdle remains at highest classification for active tissue insertion",
    "Graphene phototransistors reduce systemic sensor pipeline warmth"
  ]);
  const [newPremise, setNewPremise] = useState('');
  const [deductiveReport, setDeductiveReport] = useState<any | null>(null);

  // Future Scenario Simulators
  const [simRegulation, setSimRegulation] = useState(40);
  const [simVCCapital, setSimVCCapital] = useState(70);
  const [simMaterialSota, setSimMaterialSota] = useState(50);
  const [simulationLogText, setSimulationLogText] = useState<string[]>([]);

  // Handle Container Rezsizing
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        setDimensions({
          width: Math.max(300, entry.contentRect.width),
          height: Math.max(300, entry.contentRect.height)
        });
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Compute Layout Simulation Tick
  useEffect(() => {
    if (dimensions.width === 0) return;

    const simulation = d3.forceSimulation<GraphNode>(nodes)
      .force('link', d3.forceLink<GraphNode, GraphLink>(links.map(l => ({ ...l }))).id(d => d.id).distance(170))
      .force('charge', d3.forceManyBody().strength(-380))
      .force('center', d3.forceCenter(dimensions.width / 2, dimensions.height / 2))
      .force('collision', d3.forceCollide().radius(72));

    simulationRef.current = simulation;

    simulation.on('tick', () => {
      setNodes([...nodes]);
    });

    return () => {
      simulation.stop();
      simulationRef.current = null;
    };
  }, [nodes.length, links.length, dimensions.width, dimensions.height]);

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (isLinking) {
      setMousePos({ x: mouseX, y: mouseY });
    }

    if (draggedNodeId) {
      const draggedNode = nodes.find(n => n.id === draggedNodeId);
      if (draggedNode) {
        draggedNode.x = mouseX;
        draggedNode.y = mouseY;
        draggedNode.fx = mouseX;
        draggedNode.fy = mouseY;
        
        if (simulationRef.current) {
          simulationRef.current.alpha(0.1).restart();
        }
        setNodes([...nodes]);
      }
    }
  };

  const handleCanvasMouseUp = () => {
    if (draggedNodeId) {
      setDraggedNodeId(null);
    }
  };

  // Handle Scenario simulations slider values and dynamic status updates
  useEffect(() => {
    setNodes(prev => {
      return prev.map(n => {
        let currentS = n.status;
        if (n.type === 'Company' || n.type === 'Product') {
          if (simVCCapital < 30) currentS = 'unstable';
          else if (simRegulation > 80 && n.type === 'Company') currentS = 'critical';
          else if (simMaterialSota > 80 && currentS !== 'critical') currentS = 'emerging';
          else currentS = 'stable';
        }
        if (n.type === 'Material' || n.type === 'Technology') {
          if (simMaterialSota > 80) currentS = 'stable';
          else if (simMaterialSota < 30) currentS = 'unstable';
        }
        return { 
          ...n, 
          status: currentS,
          x: n.x,
          y: n.y,
          vx: n.vx,
          vy: n.vy,
          fx: n.fx,
          fy: n.fy
        };
      });
    });

    const logs: string[] = [];
    if (simRegulation > 80) logs.push("FDA regulations elevated to Class-IV high stress. Biotransplant startups facing critical delays.");
    if (simVCCapital < 30) logs.push("Capital markets contracting. assistives & product design phases transition to warning/unstable.");
    if (simMaterialSota > 85) logs.push("Graphene phototransistor efficiency breaches 98% milestone. Assistive glasses optical pipeline latency down to 250ns.");
    if (logs.length === 0) logs.push("Ecosystem parameters normal. Steady state heuristic nominal.");
    setSimulationLogText(logs);
  }, [simRegulation, simVCCapital, simMaterialSota]);

  // Hidden relationship path generator BFS
  const executePathfinder = () => {
    if (!hiddenStart || !hiddenEnd) return;
    
    // Simple adjacency map
    const adj: Record<string, { target: string; rel: string }[]> = {};
    nodes.forEach(n => { adj[n.id] = []; });
    links.forEach(l => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      if (adj[s]) adj[s].push({ target: t, rel: l.relationship });
      if (adj[t]) adj[t].push({ target: s, rel: l.relationship });
    });

    // BFS
    const queue: string[][] = [[hiddenStart]];
    const visited = new Set<string>([hiddenStart]);
    let foundPath: string[] = [];

    while (queue.length > 0) {
      const curr = queue.shift()!;
      const lastNode = curr[curr.length - 1];

      if (lastNode === hiddenEnd) {
        foundPath = curr;
        break;
      }

      for (const edge of (adj[lastNode] || [])) {
        if (!visited.has(edge.target)) {
          visited.add(edge.target);
          queue.push([...curr, edge.target]);
        }
      }
    }

    if (foundPath.length > 0) {
      setDiscoveredPath(foundPath);
      // Generate step-by-step description matching Palantir style
      let explanation = `Discovered ${foundPath.length - 1}-hop alignment pathway:\n`;
      for (let i = 0; i < foundPath.length - 1; i++) {
        const nA = nodes.find(n => n.id === foundPath[i])?.label;
        const nB = nodes.find(n => n.id === foundPath[i+1])?.label;
        
        // Find direct dynamic connection relationship
        const linkObj = links.find(l => {
          const s = typeof l.source === 'object' ? l.source.id : l.source;
          const t = typeof l.target === 'object' ? l.target.id : l.target;
          return (s === foundPath[i] && t === foundPath[i+1]) || (s === foundPath[i+1] && t === foundPath[i]);
        });

        explanation += `» [${nA}] ── (${linkObj?.relationship || 'is linked with'}) ──» [${nB}]\n`;
      }
      explanation += `\nStrategic Context: This indirect channel indicates that Meta/Neuralink overlapping bio-sensor designs could bypass intellectual property barriers by licensing alternative materials like Graphene via shared physical research groups and physical sciences networks.`;
      setDiscoveredLog(explanation);
    } else {
      setDiscoveredPath([]);
      setDiscoveredLog(`No direct topological connections found. Heuristic Suggestion: Connect [${nodes.find(n => n.id === hiddenStart)?.label}] to [${nodes.find(n => n.id === hiddenEnd)?.label}] under 'overlaps_with' model because they share a target category in spatial assistives.`);
    }
  };

  // Opportunity detection algorithm
  useEffect(() => {
    // Show unconnected items that share category or tags
    const ops: any[] = [];
    nodes.forEach(ni => {
      nodes.forEach(nj => {
        if (ni.id >= nj.id) return;
        // Check if directly linked
        const linked = links.some(l => {
          const s = typeof l.source === 'object' ? l.source.id : l.source;
          const t = typeof l.target === 'object' ? l.target.id : l.target;
          return (s === ni.id && t === nj.id) || (s === nj.id && t === ni.id);
        });

        if (!linked && ni.category === nj.category) {
          ops.push({
            nodeA: ni,
            nodeB: nj,
            synergy: 84 + Math.floor(Math.random() * 14),
            justification: `Both operate under the ${ni.category} framework. Foraging raw patent claims suggests high-probability synergy.`
          });
        }
      });
    });
    setOpportunitys(ops.slice(0, 4));
  }, [nodes.length, links.length]);

  // Convergence calculation 
  const executeConvergenceAnalysis = () => {
    if (convergenceNodes.length < 2) return;
    const selectedList = nodes.filter(n => convergenceNodes.includes(n.id));
    
    // Calculate simulated overlap percentage
    const indexValue = Math.min(98, 45 + (selectedList.length * 12) + Math.floor(Math.random() * 15));
    
    setConvergenceReport({
      percentage: indexValue,
      breakthroughName: "Cerebro-Visual Haptic Platform",
      explanation: `Dossier shows that combining these ${selectedList.length} entities enables a unified assistive pathfinder framework. Biocompatible sensors reduce neural noise limits to let Orion display projection update under 1.2ms without motion nausea.`,
      materialsCoverage: "Grade I Medical Graphene",
      regulatoryMoat: "FDA Assistive Device Fast-track nominal"
    });
  };

  // Strategic reasoning analyzer
  const generateDeductiveReasoning = () => {
    setDeductiveReport({
      proofs: [
        { premise: "Premise 1: " + premises[0], status: "VALID" },
        { premise: "Premise 2: " + premises[1], status: "VALID" },
        { premise: "Premise 3: " + premises[2], status: "ASSUMED" }
      ],
      inference: "Therefore, clinical fast-track trajectories will heavily favor high-density array implants styled on low-warmth graphene. Strategic competitors who fail to file low-thermal waveguide patents are effectively locked out of FDA certification within 18 months."
    });
  };

  // Add customized Node from Signal Library Left
  const addEntity = (label: string, type: EntityType, desc: string, category: string) => {
    const freshId = String(nodes.length + 10);
    const nNode: GraphNode = {
      id: freshId,
      label,
      type,
      status: 'stable',
      description: desc,
      category,
      x: dimensions.width / 2 + (Math.random() - 0.5) * 120,
      y: dimensions.height / 2 + (Math.random() - 0.5) * 120
    };
    setNodes(prev => [...prev, nNode]);
    setSelectedNode(nNode);
  };

  // Link selected element
  const linkNodes = (sourceId: string, targetId: string) => {
    const isDup = links.some(l => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      return (s === sourceId && t === targetId) || (s === targetId && t === sourceId);
    });

    if (isDup) return;
    setLinks(prev => [...prev, { source: sourceId, target: targetId, relationship: selectedRelationship }]);
    setIsLinking(false);
    setConnectingNode(null);
  };

  // Clear Landscape
  const handleReset = () => {
    setNodes(INITIAL_NODES.map(n => ({ ...n })));
    setLinks(INITIAL_LINKS.map(l => ({ ...l })));
    setConvergenceNodes([]);
    setConvergenceReport(null);
    setDiscoveredPath([]);
    setDiscoveredLog('');
    setSelectedNode(INITIAL_NODES[0]);
  };

  // Pre-configured libraries of custom node types for dragging of items
  const CUSTOM_LIBRARY_ITEMS = [
    { label: 'Valencian Haptic Glove', type: 'Product', desc: 'Tactile navigation peripheral.', category: 'Assistive Devices' },
    { label: 'Phased Array Ultrasound', type: 'Technology', desc: 'Contactless acoustic feedback overlay.', category: 'Assistive Devices' },
    { label: 'Retinal Ray Patent EP22', type: 'Patent', desc: 'European patent covering retinal projection optics.', category: 'Intellectual Property' },
    { label: 'Stanford Bioeng Unit', type: 'Researcher', desc: 'Elite academic department researching cybernetics.', category: 'Academic' },
    { label: 'lux-corp', type: 'Investor', desc: 'A prominent private trust focused on robotics.', category: 'Financial' },
    { label: 'Titanium Scaffold', type: 'Material', desc: 'Highly resistant anti-corrosion skeleton.', category: 'Physical Science' }
  ];

  return (
    <div className="p-4 lg:p-6 h-full flex flex-col space-y-6 w-full text-slate-100 font-sans relative max-w-none">
      
      {/* Top Header Hub */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-white/10 pb-6 gap-4 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 bg-[#FF5300] rounded-full animate-ping" />
            <div className="text-[10px] text-[#FF5300] tracking-[0.4em] font-mono font-bold uppercase">
              MODULE // RECTILINEAR ONTOLOGY MAP
            </div>
            <div className="text-[9px] px-1.5 py-0.5 bg-white/5 text-slate-400 font-mono rounded border border-white/10">
              PALANTIR v2.3 INTERFACE
            </div>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tighter uppercase text-white font-sans flex items-center gap-3">
            <Network className="text-[#FF5300] shrink-0" size={24} />
            Ontology Graph + Strategic Sandbox
          </h2>
          <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
            Multi-layered relationship intelligence map. Formulate deductive proofs, trace hidden syndicates, and project future VC/regulatory simulated parameters.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button 
            onClick={handleReset}
            className="flex items-center gap-1.5 bg-white/5 border border-white/10 hover:border-white/20 px-3.5 py-2.5 rounded-lg text-[10px] font-mono uppercase tracking-widest text-slate-300 transition-all hover:text-white cursor-pointer"
          >
            <RotateCcw size={12} /> RESTORE SEED TOPOLOGY
          </button>
        </div>
      </div>

      {/* Strategic Actions Menu Bar */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-2 bg-[#0c1017] border border-white/10 p-1.5 rounded-xl text-center items-center shrink-0">
        <button 
          onClick={() => setActiveAnalysisMode('hidden')}
          className={cn(
            "p-2.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5",
            activeAnalysisMode === 'hidden' ? 'bg-[#FF5300] text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          )}
        >
          <Eye size={12} /> Hidden Finder
        </button>
        <button 
          onClick={() => setActiveAnalysisMode('opportunity')}
          className={cn(
            "p-2.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5",
            activeAnalysisMode === 'opportunity' ? 'bg-[#FF5300] text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          )}
        >
          <Sparkles size={12} /> Gap Opportunities
        </button>
        <button 
          onClick={() => setActiveAnalysisMode('convergence')}
          className={cn(
            "p-2.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5",
            activeAnalysisMode === 'convergence' ? 'bg-[#FF5300] text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          )}
        >
          <Layers size={12} /> Convergence Analyst
        </button>
        <button 
          onClick={() => setActiveAnalysisMode('reasoning')}
          className={cn(
            "p-2.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5",
            activeAnalysisMode === 'reasoning' ? 'bg-[#FF5300] text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          )}
        >
          <Brain size={12} /> Strategic Reasoning
        </button>
        <button 
          onClick={() => setActiveAnalysisMode('simulation')}
          className={cn(
            "p-2.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5",
            activeAnalysisMode === 'simulation' ? 'bg-[#FF5300] text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          )}
        >
          <Sliders size={12} /> Future Simulators
        </button>
        <button 
          onClick={() => setActiveAnalysisMode('details')}
          className={cn(
            "p-2.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5",
            activeAnalysisMode === 'details' ? 'bg-[#FF5300] text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          )}
        >
          <Info size={12} /> Selected Inspector
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start flex-1 min-h-0">
        
        {/* Center: D3 Interactive Sandbox Stage (NOW FULL-WIDTH CENTERPIECE) */}
        <div className="col-span-12 space-y-4">
          
          <div className="bg-[#090c12] border border-white/10 rounded-2xl p-5 shadow-2xl flex flex-col items-center justify-between gap-4 font-mono select-none">
            
            {/* Legend guide banner */}
            <div className="flex flex-wrap gap-2 text-[9px] uppercase items-center font-bold tracking-wider text-slate-400 w-full border-b border-white/5 pb-2">
              <span className="text-[#FF5300] font-black">LEGEND:</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> stable</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> emerging</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> unstable</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" /> critical</span>
            </div>

            {/* Core Interactive Canvas Wrapper */}
            <div 
              ref={containerRef}
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUp}
              onMouseLeave={handleCanvasMouseUp}
              className="relative w-full h-[740px] bg-[#05070a] rounded-xl overflow-hidden border border-white/5 flex items-center justify-center cursor-grab active:cursor-grabbing shadow-inner"
            >
              
              {/* Radian layout coordinates overlay layer */}
              <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
                   style={{ 
                     backgroundImage: 'radial-gradient(ellipse at center, white 1px, transparent 1px)', 
                     backgroundSize: '36px 36px'
                   }} 
              />

              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10 pointer-events-none text-slate-600 text-[10px] font-mono">
                <div>WORKSPACE COORDINATE: CLR.pal.05</div>
                <div>NODES COUNT: {nodes.length} // LINKS: {links.length}</div>
              </div>

              {/* Linking helper overlay */}
              {isLinking && (
                <div className="absolute top-4 right-4 bg-orange-600 text-white font-mono text-[9px] font-black px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2 z-20 animate-pulse">
                  <LinkIcon size={12} /> DRAWING CONNECT POINT FROM: {connectingNode?.label.toUpperCase()}
                  <button onClick={() => { setIsLinking(false); setConnectingNode(null); }} className="bg-black/20 hover:bg-black/40 p-0.5 rounded text-white ml-2 font-black font-mono">
                    CANCEL
                  </button>
                </div>
              )}

              {/* Draw canvas line indicators */}
              <svg ref={svgRef} className="absolute inset-0 w-full h-full pointer-events-auto">
                <g>
                  {isLinking && connectingNode && connectingNode.x !== undefined && connectingNode.y !== undefined && (
                    <line 
                      x1={connectingNode.x}
                      y1={connectingNode.y}
                      x2={mousePos.x}
                      y2={mousePos.y}
                      stroke="#FF5300"
                      strokeWidth={2.5}
                      strokeDasharray="4,4"
                      className="animate-pulse"
                    />
                  )}
                  {links.map((link, idx) => {
                    const sourceNode = typeof link.source === 'object' ? link.source : nodes.find(n => n.id === link.source);
                    const targetNode = typeof link.target === 'object' ? link.target : nodes.find(n => n.id === link.target);

                    if (!sourceNode || !targetNode) return null;
                    if (sourceNode.x === undefined || sourceNode.y === undefined || targetNode.x === undefined || targetNode.y === undefined) return null;

                    // Whether highlighted as discovered BFS path
                    const isPassed = discoveredPath.length > 0 && 
                      discoveredPath.includes(sourceNode.id) && 
                      discoveredPath.includes(targetNode.id);

                    return (
                      <g key={idx}>
                        <line 
                          x1={sourceNode.x}
                          y1={sourceNode.y}
                          x2={targetNode.x}
                          y2={targetNode.y}
                          stroke={isPassed ? "#faad14" : "rgba(255, 255, 255, 0.08)"}
                          strokeWidth={isPassed ? 4 : 1.5}
                          strokeDasharray={isPassed ? "none" : (link.relationship === 'competes_with' || link.relationship === 'disrupts' ? '5,5' : 'none')}
                        />
                        {/* Interactive text relationship label tag midpoint along path */}
                        <foreignObject
                          x={(sourceNode.x + targetNode.x) / 2 - 40}
                          y={(sourceNode.y + targetNode.y) / 2 - 10}
                          width={80}
                          height={20}
                          className="overflow-visible pointer-events-none"
                        >
                          <div className={cn(
                            "text-[8px] font-mono px-1.5 py-0.5 rounded text-center truncate uppercase leading-none border mx-auto transition-colors",
                            isPassed 
                              ? "bg-amber-500/95 text-black font-black border-amber-400" 
                              : "bg-[#06090e]/90 text-[#FF5300] border-white/5 hover:border-slate-500"
                          )}>
                            {link.relationship}
                          </div>
                        </foreignObject>
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* Floating Interactive React Nodes inside viewport coordinates */}
              <div className="absolute inset-0 pointer-events-none">
                {nodes.map(node => {
                  if (node.x === undefined || node.y === undefined) return null;
                  
                  const activeTypeDetails = ENTITY_TYPEMAP[node.type] || ENTITY_TYPEMAP['Company'];
                  const Icon = activeTypeDetails.icon;
                  const isSelected = selectedNode?.id === node.id;
                  const isHighlighted = discoveredPath.includes(node.id);

                  return (
                    <div
                      key={node.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isLinking && connectingNode) {
                          if (connectingNode.id !== node.id) {
                            linkNodes(connectingNode.id, node.id);
                          }
                        } else {
                          setSelectedNode(node);
                        }
                      }}
                      onMouseDown={(e) => {
                        if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).closest('select') || (e.target as HTMLElement).closest('input')) {
                          return;
                        }
                        e.preventDefault();
                        setDraggedNodeId(node.id);
                        
                        // Capture and fix node coordinate position during drag
                        setNodes(prev => prev.map(n => {
                          if (n.id === node.id) {
                            n.fx = n.x;
                            n.fy = n.y;
                          }
                          return n;
                        }));
                      }}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        setNodes(prev => prev.map(n => {
                          if (n.id === node.id) {
                            n.fx = undefined;
                            n.fy = undefined;
                          }
                          return n;
                        }));
                        if (simulationRef.current) {
                          simulationRef.current.alpha(0.3).restart();
                        }
                      }}
                      className={cn(
                        "absolute pointer-events-auto cursor-pointer p-2.5 rounded-xl border flex items-center gap-2 shadow-2xl select-none transition-colors duration-150 transform -translate-x-1/2 -translate-y-1/2",
                        isSelected 
                          ? "bg-[#FF5300] text-white border-white ring-4 ring-[#FF5300]/25 z-40 scale-105" 
                          : isHighlighted 
                            ? "bg-amber-500 font-bold text-black border-amber-300 z-30 ring-2 ring-amber-400 animate-pulse"
                            : "bg-[#090c12]/90 hover:bg-[#121926] text-slate-100 border-white/10 hover:border-slate-400"
                      )}
                      style={{ 
                        left: `${node.x}px`, 
                        top: `${node.y}px` 
                      }}
                      title="Double click to release manual positioning"
                    >
                      {/* Interactive glowing status dots */}
                      <span className={cn(
                        "w-2 h-2 rounded-full absolute -top-1 -right-1",
                        node.status === 'stable' ? 'bg-emerald-400 shadow-[0_0_8px_#22c55e]' :
                        node.status === 'emerging' ? 'bg-amber-400 shadow-[0_0_8px_#eab308]' :
                        node.status === 'unstable' ? 'bg-rose-400 shadow-[0_0_8px_#f43f5e]' :
                        'bg-red-500 shadow-[0_0_8px_#ef4444] animate-ping'
                      )} />

                      <div className="p-1 rounded bg-black/20 shrink-0">
                        <Icon size={12} style={{ color: isSelected || isHighlighted ? '#fff' : activeTypeDetails.color }} />
                      </div>

                      <div className="flex flex-col text-left leading-none">
                        <span className={cn(
                          "text-[7px] uppercase font-bold/80 tracking-widest",
                          isSelected ? "text-white/80" : isHighlighted ? "text-slate-900" : "text-slate-500"
                        )}>
                          {node.type}
                        </span>
                        <span className="text-[10px] font-bold tracking-tight text-white mt-0.5 whitespace-nowrap" style={{ color: isHighlighted ? '#000' : '#fff' }}>
                          {node.label}
                        </span>
                      </div>

                      {/* linking node anchor button helper */}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setConnectingNode(node);
                          setIsLinking(true);
                        }}
                        className="ml-1.5 p-1 rounded bg-white/5 text-slate-400 hover:text-white hover:bg-white/15 cursor-crosshair shrink-0 transition-colors"
                        title="Anchor link to another node"
                      >
                        <LinkIcon size={8} />
                      </button>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Quick action linking controller tool row */}
            <div className="flex flex-wrap items-center justify-between w-full border-t border-white/5 pt-3 text-[10px] text-slate-400">
              <div className="flex items-center gap-2">
                <span className="font-bold uppercase">Linking Relation:</span>
                <select 
                  value={selectedRelationship}
                  onChange={(e) => setSelectedRelationship(e.target.value as any)}
                  className="bg-[#121926] text-[#FF5300] font-mono border border-white/5 rounded px-2.5 py-1 text-[10px] cursor-pointer"
                >
                  <option value="owns">owns</option>
                  <option value="competes_with">competes_with</option>
                  <option value="cites">cites</option>
                  <option value="invests_in">invests_in</option>
                  <option value="acquires">acquires</option>
                  <option value="develops">develops</option>
                  <option value="licenses">licenses</option>
                  <option value="partners_with">partners_with</option>
                  <option value="manufactures">manufactures</option>
                  <option value="replaces">replaces</option>
                  <option value="disrupts">disrupts</option>
                  <option value="overlaps_with">overlaps_with</option>
                  <option value="enables">enables</option>
                  <option value="depends_on">depends_on</option>
                </select>
              </div>

              <div className="text-slate-500">
                DRAG to position elements. DOUBLE-CLICK node to float again. Click anchor to connect.
              </div>
            </div>

          </div>

        </div>

        {/* Left Side: Signal Addition Matrix Drawer */}
        <div className="col-span-12 lg:col-span-6 space-y-6">
          
          {/* Signal Library & Builder Box */}
          <div className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4">
            <h3 className="font-mono text-[10px] text-[#FF5300] uppercase font-bold tracking-widest flex items-center gap-1.5">
              <Database size={13} /> Signals Taxonomy Library
            </h3>
            
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Deploy raw strategic nodes directly onto topological vectors below, or search active database frames.
            </p>

            <div className="relative">
              <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="text"
                placeholder="Search raw seed components..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#121926] border border-white/5 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-[#FF5300]/50"
              />
            </div>

            {/* Configured seed buttons grid to push entity */}
            <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1">
              {CUSTOM_LIBRARY_ITEMS
                .filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((item, index) => {
                  const details = ENTITY_TYPEMAP[item.type as EntityType] || ENTITY_TYPEMAP['Company'];
                  const Icon = details.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => addEntity(item.label, item.type as any, item.desc, item.category)}
                      className="w-full p-2.5 bg-[#121926]/40 hover:bg-[#121926] border border-white/5 rounded-xl hover:border-[#FF5300]/30 transition-all font-mono text-left flex items-start justify-between cursor-pointer group"
                    >
                      <div className="space-y-1 truncate">
                        <div className="flex items-center gap-2">
                          <span className="text-[7px] font-bold px-1 py-0.2 rounded uppercase truncate" style={{ color: details.color, backgroundColor: details.bg, border: `1px solid ${details.border}` }}>
                            {item.type}
                          </span>
                          <span className="text-[9px] text-slate-500 uppercase truncate text-right">
                            {item.category}
                          </span>
                        </div>
                        <div className="text-[11px] font-bold text-slate-200 group-hover:text-white transition-colors truncate">
                          {item.label}
                        </div>
                        <p className="text-[9px] text-slate-500 truncate leading-snug">
                          {item.desc}
                        </p>
                      </div>
                      <Plus size={12} className="text-[#FF5300]/70 group-hover:text-[#FF5300] shrink-0 mt-1 ml-1" />
                    </button>
                  );
                })}
            </div>

            {/* custom add form */}
            <div className="border-t border-white/5 pt-3 space-y-2">
              <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Custom Node Constructor</div>
              <input 
                id="custom_lbl"
                type="text"
                placeholder="e.g. Stanford AI Prosthetics"
                className="w-full bg-[#121926] border border-white/5 rounded-lg p-2 text-xs placeholder-slate-600 font-mono text-white focus:outline-none"
              />
              <select 
                id="custom_type"
                className="w-full bg-[#121926] border border-white/5 rounded-lg p-2 text-xs font-mono text-slate-300 focus:outline-none cursor-pointer"
              >
                <option value="Company">Company</option>
                <option value="Patent">Patent</option>
                <option value="Product">Product</option>
                <option value="Technology">Technology</option>
                <option value="Researcher">Researcher</option>
                <option value="Founder">Founder</option>
                <option value="Investor">Investor</option>
                <option value="Industry">Industry</option>
                <option value="Material">Material</option>
                <option value="Disease">Disease</option>
                <option value="Regulation">Regulation</option>
                <option value="Competitor">Competitor</option>
                <option value="Scientific Concept">Scientific Concept</option>
              </select>
              <button
                onClick={() => {
                  const lblEl = document.getElementById('custom_lbl') as HTMLInputElement;
                  const typeEl = document.getElementById('custom_type') as HTMLSelectElement;
                  if (lblEl && lblEl.value) {
                    addEntity(lblEl.value, typeEl.value as any, "Arbitrary researcher node added under sandbox controls.", "Spatial Tech");
                    lblEl.value = '';
                  }
                }}
                className="w-full bg-slate-800 hover:bg-[#FF5300] text-white py-2 rounded-lg text-[9px] font-mono uppercase tracking-wider font-extrabold transition-all cursor-pointer"
              >
                DEPLOY ONTOLOGY NODE
              </button>
            </div>
          </div>

          {/* Connected Links Index */}
          <div className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-3">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-black flex items-center justify-between">
              <span>Ontology Relationship Ledger</span>
              <span className="text-slate-500 font-bold">#{links.length} LINES</span>
            </div>

            <div className="space-y-1 max-h-[220px] overflow-y-auto pr-1">
              {links.map((link, idx) => {
                const s = typeof link.source === 'object' ? link.source.label : nodes.find(n => n.id === link.source)?.label || link.source;
                const t = typeof link.target === 'object' ? link.target.label : nodes.find(n => n.id === link.target)?.label || link.target;
                
                return (
                  <div key={idx} className="flex items-center justify-between p-2 bg-[#121926]/20 border border-white/5 rounded-lg text-[9px] font-mono text-slate-300 gap-2">
                    <span className="truncate text-slate-450 font-bold max-w-[80px]" title={s}>{s}</span>
                    <span className="text-[#FF5300] lowercase shrink-0 font-bold bg-[#FF5300]/10 px-1.5 py-0.5 rounded border border-[#FF5300]/20">{link.relationship}</span>
                    <span className="truncate text-slate-450 font-bold max-w-[80px]" title={t}>{t}</span>
                    <button 
                      onClick={() => setLinks(prev => prev.filter((_, i) => i !== idx))}
                      className="text-slate-600 hover:text-red-500 shrink-0 font-bold ml-1"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Side: Active Analysis HUD Panel */}
        <div className="col-span-12 lg:col-span-6 space-y-6">
          
          <AnimatePresence mode="wait">
            
            {/* 1. HDD METHOD PANEL: Hidden relationship finder */}
            {activeAnalysisMode === 'hidden' && (
              <motion.div 
                key="hidden"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4"
              >
                <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                  <Eye className="text-[#FF5300]" size={15} />
                  <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                    Hidden Relationship Discovery
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  Execute BFS multi-hop analysis across sparse nodes to reveal indirect affiliations, hidden syndicates, or compliance leaks.
                </p>

                <div className="space-y-3 font-mono text-[10px]">
                  <div className="space-y-1">
                    <label className="text-[8px] text-slate-500 uppercase font-black tracking-widest">Source Entity</label>
                    <select 
                      value={hiddenStart}
                      onChange={(e) => setHiddenStart(e.target.value)}
                      className="w-full bg-[#121926] border border-white/15 p-2 rounded text-slate-200 cursor-pointer"
                    >
                      <option value="">Choose Node...</option>
                      {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] text-slate-500 uppercase font-black tracking-widest">Target Entity</label>
                    <select 
                      value={hiddenEnd}
                      onChange={(e) => setHiddenEnd(e.target.value)}
                      className="w-full bg-[#121926] border border-white/15 p-2 rounded text-slate-200 cursor-pointer"
                    >
                      <option value="">Choose Node...</option>
                      {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                    </select>
                  </div>

                  <button 
                    onClick={executePathfinder}
                    className="w-full bg-[#FF5300] hover:bg-orange-600 font-bold py-2.5 rounded-lg text-white font-mono uppercase tracking-widest text-[9px] cursor-pointer"
                  >
                    DISCOVER INTEL PATHWAYS
                  </button>
                </div>

                {discoveredLog && (
                  <div className="p-3 bg-black/40 border border-white/5 rounded-lg text-[10px] font-mono leading-relaxed space-y-2">
                    <div className="text-[8px] text-[#faad14] uppercase tracking-widest font-black flex items-center gap-1">
                      <Sparkles size={11} /> HEURISTIC BREAKDOWN REPORT
                    </div>
                    <pre className="whitespace-pre-wrap select-text text-slate-300 font-mono text-[9px] leading-snug">
                      {discoveredLog}
                    </pre>
                  </div>
                )}
              </motion.div>
            )}

            {/* 2. GAP OPPORTUNITY FINDER PANEL */}
            {activeAnalysisMode === 'opportunity' && (
              <motion.div 
                key="opportunity"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4"
              >
                <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                  <Sparkles className="text-[#FF5300]" size={15} />
                  <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                    Opportunity Gap Detection
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  Scanning for unconnected clusters sharing matching context matrices to recommend logical partnerships or IP filings.
                </p>

                <div className="space-y-2 max-h-[440px] overflow-y-auto">
                  {opportunitys.map((op, idx) => (
                    <div key={idx} className="p-3 bg-[#121926]/40 border border-white/5 rounded-xl space-y-2 font-mono text-[10px]">
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-400 font-black">{op.synergy}% SYNERGY Match</span>
                        <TrendingUp size={11} className="text-emerald-400" />
                      </div>
                      <div className="text-slate-300">
                        <span className="font-bold block text-white">{op.nodeA.label}</span>
                        <span className="text-slate-500 block">overlaps semantic taxonomy category with:</span>
                        <span className="font-bold block text-white">{op.nodeB.label}</span>
                      </div>
                      <p className="text-[9px] text-slate-400 italic">
                        "{op.justification}"
                      </p>
                      <button 
                        onClick={() => {
                          linkNodes(op.nodeA.id, op.nodeB.id);
                        }}
                        className="w-full bg-white/5 hover:bg-[#FF5300] border border-white/10 text-white rounded font-bold py-1 uppercase text-[8px] tracking-wider transition-colors cursor-pointer"
                      >
                        Enact Opportunity Link
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 3. CONVERGENCE MOAT ANALYST PANEL */}
            {activeAnalysisMode === 'convergence' && (
              <motion.div 
                key="convergence"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4"
              >
                <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                  <Layers className="text-[#FF5300]" size={15} />
                  <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                    Convergence Analysis
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  Select 3 or more nodes to calculate if they converge on a single disruptive breakthrough technology or product.
                </p>

                {/* Multiselect nodes list checkboxes */}
                <div className="space-y-1 max-h-[220px] overflow-y-auto pr-1">
                  {nodes.map(n => {
                    const activeType = ENTITY_TYPEMAP[n.type] || ENTITY_TYPEMAP['Company'];
                    const Icon = activeType.icon;
                    return (
                      <label key={n.id} className="flex items-center gap-2 p-1.5 hover:bg-white/5 rounded cursor-pointer select-none font-mono text-[10px]">
                        <input 
                          type="checkbox"
                          checked={convergenceNodes.includes(n.id)}
                          onChange={() => {
                            setConvergenceNodes(prev => 
                              prev.includes(n.id) ? prev.filter(id => id !== n.id) : [...prev, n.id]
                            );
                          }}
                          className="rounded border-slate-700 bg-slate-900 text-[#FF5300] focus:ring-0 cursor-pointer"
                        />
                        <Icon size={11} style={{ color: activeType.color }} />
                        <span className="text-slate-300 truncate">{n.label}</span>
                      </label>
                    );
                  })}
                </div>

                <button 
                  onClick={executeConvergenceAnalysis}
                  disabled={convergenceNodes.length < 2}
                  className="w-full bg-[#FF5300] hover:bg-orange-600 disabled:bg-slate-800 disabled:opacity-40 font-bold py-2.5 rounded-lg text-white font-mono uppercase tracking-widest text-[9px] cursor-pointer"
                >
                  CALCULATE CONVERGENCE INDEX
                </button>

                {convergenceReport && (
                  <div className="bg-black/50 border border-white/10 p-3 rounded-xl font-mono text-[10px] space-y-3">
                    <div className="flex items-center justify-between text-[#FF5300] tracking-wider font-bold">
                      <span>CONVERGENCE ALIGNMENT</span>
                      <span>{convergenceReport.percentage}% OVERLAP</span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[8px] text-slate-500 uppercase font-black">Predicted Breakthrough</span>
                      <div className="font-bold text-white text-[11px] font-sans">
                        {convergenceReport.breakthroughName}
                      </div>
                    </div>

                    <p className="text-[9px] text-slate-400 italic leading-snug">
                      "{convergenceReport.explanation}"
                    </p>

                    <div className="grid grid-cols-2 text-[8px] gap-2 border-t border-white/5 pt-2 text-slate-500 uppercase">
                      <div>
                        <span className="block font-black text-slate-400">Material synergy</span>
                        {convergenceReport.materialsCoverage}
                      </div>
                      <div>
                        <span className="block font-black text-slate-400">Regulatory Moat</span>
                        {convergenceReport.regulatoryMoat}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* 4. STRATEGIC REASONING DEDUCTION PANEL */}
            {activeAnalysisMode === 'reasoning' && (
              <motion.div 
                key="reasoning"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4"
              >
                <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                  <Brain className="text-[#FF5300]" size={15} />
                  <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                    Strategic Reasoning Engine
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  Construct dynamic syllogistic premises over patent and regulatory nodes to output definitive competitive market forecasts.
                </p>

                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {premises.map((p, idx) => (
                    <div key={idx} className="flex gap-1.5 p-2 bg-[#121926]/40 border border-white/5 rounded-lg text-[9px] font-mono text-slate-300">
                      <span className="text-[#FF5300] font-black shrink-0">P{idx + 1}:</span>
                      <span className="leading-snug">{p}</span>
                      <button 
                        onClick={() => setPremises(prev => prev.filter((_, i) => i !== idx))}
                        className="text-slate-600 hover:text-white shrink-0 ml-auto"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-1.5">
                  <input 
                    type="text"
                    value={newPremise}
                    onChange={(e) => setNewPremise(e.target.value)}
                    placeholder="e.g. Meta Orion bypasses FDA via external haptic bands"
                    className="flex-1 bg-[#121926] border border-white/5 rounded px-2 py-1 text-[10px] font-mono focus:outline-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newPremise) {
                        setPremises(p => [...p, newPremise]);
                        setNewPremise('');
                      }
                    }}
                  />
                  <button 
                    onClick={() => {
                      if (newPremise) {
                        setPremises(p => [...p, newPremise]);
                        setNewPremise('');
                      }
                    }}
                    className="bg-[#FF5300] px-2 py-1 rounded text-[10px] font-mono font-black"
                  >
                    +
                  </button>
                </div>

                <button 
                  onClick={generateDeductiveReasoning}
                  disabled={premises.length === 0}
                  className="w-full bg-[#FF5300] hover:bg-orange-600 font-bold py-2.5 rounded-lg text-white font-mono uppercase tracking-widest text-[9px] cursor-pointer"
                >
                  SYNTESIZE DEDUCTIVE INFERENCE
                </button>

                {deductiveReport && (
                  <div className="bg-black/50 border border-white/10 p-3 rounded-xl font-mono text-[10px] space-y-3">
                    <div className="text-[#faad14] font-bold tracking-widest uppercase text-[8px] flex items-center gap-1">
                      <Zap size={10} /> Dynamic Inference Outcome
                    </div>
                    
                    <p className="text-[10px] text-slate-200 leading-relaxed font-sans antialiased italic bg-white/5 p-2.5 rounded border border-white/5">
                      "{deductiveReport.inference}"
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {/* 5. FUTURE FUTURE SCENARIO SIMULATIONS PANEL */}
            {activeAnalysisMode === 'simulation' && (
              <motion.div 
                key="simulation"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4"
              >
                <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                  <Sliders className="text-[#FF5300]" size={15} />
                  <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                    Cascading Future Simulations
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  Tweak macro ecosystem parameters to simulate cascading visual health statuses across companies and products below.
                </p>

                <div className="space-y-4 font-mono text-[10px]">
                  
                  {/* Slider 1 */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-slate-400 uppercase font-black tracking-widest text-[8px]">
                      <span>FDA regulatory tightening</span>
                      <span className="text-white font-bold">{simRegulation}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="100" value={simRegulation}
                      onChange={(e) => setSimRegulation(Number(e.target.value))}
                      className="w-full bg-[#121926] accent-[#FF5300] rounded-lg h-1.5 appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Slider 2 */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-slate-400 uppercase font-black tracking-widest text-[8px]">
                      <span>Deep-tech VC Capital Flow</span>
                      <span className="text-white font-bold">{simVCCapital}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="100" value={simVCCapital}
                      onChange={(e) => setSimVCCapital(Number(e.target.value))}
                      className="w-full bg-[#121926] accent-[#FF5300] rounded-lg h-1.5 appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Slider 3 */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-slate-400 uppercase font-black tracking-widest text-[8px]">
                      <span>Material Science Sota Speed</span>
                      <span className="text-white font-bold">{simMaterialSota}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="100" value={simMaterialSota}
                      onChange={(e) => setSimMaterialSota(Number(e.target.value))}
                      className="w-full bg-[#121926] accent-[#FF5300] rounded-lg h-1.5 appearance-none cursor-pointer"
                    />
                  </div>

                </div>

                <div className="border-t border-white/5 pt-3 space-y-2 font-mono text-[10px]">
                  <div className="text-[8px] text-slate-500 uppercase tracking-widest font-black">Simulation Event Horizon:</div>
                  {simulationLogText.map((text, idx) => (
                    <div key={idx} className="p-2.5 bg-[#FF5300]/5 border border-[#FF5300]/10 rounded font-sans text-slate-300 leading-relaxed text-[10px] italic">
                      {text}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 6. GENERAL DEFAULT INSPECTOR: Node Details profile */}
            {activeAnalysisMode === 'details' && (
              <motion.div 
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-[#0c1017] border border-white/10 p-5 rounded-2xl flex flex-col space-y-4"
              >
                <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                  <Info className="text-[#FF5300]" size={15} />
                  <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                    Topological Node Inspector
                  </span>
                </div>

                {selectedNode ? (
                  <div className="space-y-4 font-mono text-[10px]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[8px] text-black bg-white uppercase font-black">
                          {selectedNode.type}
                        </span>
                        <span className="text-slate-500 text-[8px] uppercase">
                          {selectedNode.category}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold tracking-tight text-white leading-tight font-sans mt-1">
                        {selectedNode.label}
                      </h4>
                    </div>

                    <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-slate-300 font-sans text-xs italic leading-relaxed">
                      "{selectedNode.description}"
                    </div>

                    <div className="grid grid-cols-2 gap-2 border-t border-white/5 pt-3 uppercase tracking-wider text-[8px] text-slate-500">
                      <div>
                        <span className="block font-black text-slate-400">Node ID</span>
                        PAL-{selectedNode.id}
                      </div>
                      <div>
                        <span className="block font-black text-slate-400">Status pulse</span>
                        <span className={cn(
                          "font-bold",
                          selectedNode.status === 'stable' ? "text-emerald-400" :
                          selectedNode.status === 'unstable' ? "text-rose-400" : "text-amber-400"
                        )}>
                          {selectedNode.status.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/5 space-y-2">
                      <div className="text-[8px] text-[#FF5300] uppercase font-black tracking-widest">Interactive simulation override</div>
                      <p className="text-[9px] text-slate-500 leading-snug font-sans">
                        Purging or re-seeding this node deletes connected vector claims across current workspace files.
                      </p>
                      
                      <button 
                        onClick={() => {
                          setNodes(prev => prev.filter(n => n.id !== selectedNode.id));
                          setLinks(prev => prev.filter(l => {
                            const s = typeof l.source === 'object' ? l.source.id : l.source;
                            const t = typeof l.target === 'object' ? l.target.id : l.target;
                            return s !== selectedNode.id && t !== selectedNode.id;
                          }));
                          setSelectedNode(null);
                        }}
                        className="w-full bg-red-950/40 hover:bg-red-900/80 border border-red-900/30 text-red-400 py-2 rounded-lg text-[9px] font-mono uppercase tracking-widest font-black transition-all cursor-pointer"
                      >
                        PURGE NODE VECTOR OUTFLOW
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-10 text-center italic text-slate-500 font-mono text-xs">
                    No active node selected. Click any node on the sandbox surface to inspect parameters.
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
