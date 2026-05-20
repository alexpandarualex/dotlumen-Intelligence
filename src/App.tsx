import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Rss, 
  Share2, 
  Zap, 
  Shield, 
  BarChart3, 
  MessageSquareText, 
  LayoutDashboard,
  BrainCircuit,
  Bell,
  Settings,
  Users,
  Loader2,
  LogIn,
  LogOut,
  Database,
  Cpu,
  FileText,
  Sparkles,
  Trash2,
  TrendingUp,
  Sliders,
  Briefcase,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, query, orderBy, onSnapshot, limit, getDocs } from 'firebase/firestore';
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut, signInAnonymously, User as FirebaseUser } from 'firebase/auth';
import { db, auth, handleFirestoreError, OperationType } from './lib/firebase';
import ResearchFeed from './components/ResearchFeed';
import IntelligenceGraph from './components/IntelligenceGraph';
import GTMStrategy from './components/GTMStrategy';
import StrategicReasoningEngine from './components/StrategicReasoningEngine';
import MarketIntelligenceEngine from './components/MarketIntelligenceEngine';
import ScenarioSandbox from './components/ScenarioSandbox';
import PatentIntelligenceEngine from './components/PatentIntelligenceEngine';
import InvestmentIntelligence from './components/InvestmentIntelligence';
import LumenLogo from './components/LumenLogo';
import { cn, safeParseJson } from './lib/utils';
import * as XLSX from 'xlsx';
import axios from 'axios';

type Tab = 'innovation' | 'patents' | 'market' | 'copilot' | 'convergence' | 'gtm' | 'sandbox' | 'investment';

export interface KBFile {
  name: string;
  size: string;
  type: string;
  content?: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('innovation');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.remove('light-theme');
      root.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark-theme');
      root.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Global Knowledge Base
  const [knowledgeBase, setKnowledgeBase] = useState<KBFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;

    setIsUploading(true);
    const newFiles: KBFile[] = [];

    for (const fileObj of Array.from(files)) {
      const file = fileObj as File;
      const extension = file.name.split('.').pop()?.toLowerCase();
      let content = "";

      try {
        if (['xlsx', 'xls', 'csv'].includes(extension || '')) {
          const data = await (file as File).arrayBuffer();
          const workbook = XLSX.read(data);
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          content = JSON.stringify(XLSX.utils.sheet_to_json(firstSheet).slice(0, 50)); 
        } else if (['txt', 'json', 'md'].includes(extension || '')) {
          content = await (file as File).text();
        } else {
          content = "File metadata only. Type: " + extension;
        }

        newFiles.push({
          name: (file as File).name,
          size: ((file as File).size / 1024 / 1024).toFixed(2) + ' MB',
          type: extension?.toUpperCase() || 'FILE',
          content: content.slice(0, 5000)
        });
      } catch (err) {
        console.error("Failed to parse file:", (file as File).name, err);
      }
    }

    setKnowledgeBase(prev => [...prev, ...newFiles]);
    setIsUploading(false);
  }

  const deleteFromKB = (index: number) => {
    setKnowledgeBase(prev => prev.filter((_, i) => i !== index));
  };

  // Flag to check if we explicitly logged out to prevent infinite auto-guest reconnections
  const [isLoggedOutExplicitly, setIsLoggedOutExplicitly] = useState(false);

  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await axios.get('/api/health');
        console.log("[System] Server Health:", res.data);
      } catch (e) {
        console.error("[System] Server Health Check Failed:", e);
      }
    }
    checkHealth();

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          email: firebaseUser.email || 'guest@dotlumen.com',
          photoURL: firebaseUser.photoURL,
          uid: firebaseUser.uid
        });
        setIsLoggedOutExplicitly(false);
        setAuthLoading(false);
      } else {
        if (!isLoggedOutExplicitly) {
          try {
            await signInAnonymously(auth);
          } catch (error) {
            console.log("[System] Automatic guest authentication shifted to local offline mode.");
            // Fallback mock credentials so UI remains completely visible and interactable
            setUser({
              email: 'guest@dotlumen.com',
              photoURL: null,
              uid: 'guest-user-123'
            });
            setAuthLoading(false);
          }
        } else {
          setUser(null);
          setAuthLoading(false);
        }
      }
    });

    return () => unsubscribe();
  }, [isLoggedOutExplicitly]);

  const handleLogin = async () => {
    if (isLoggingIn) return;
    setIsLoggingIn(true);
    setAuthError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      if (error.code === 'auth/cancelled-popup-request' || error.code === 'auth/popup-closed-by-user') {
        // Silently ignore or show a very soft hint
      } else {
        console.error("Login failed:", error);
        setAuthError(error.message || "Authentication failed. Please try again.");
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedOutExplicitly(true);
    signOut(auth);
  };

  if (authLoading) {
    return (
      <div className={cn("h-screen bg-[#06090e] flex flex-col items-center justify-center gap-4 relative scanline", !isDarkMode ? "light-theme" : "dark-theme")}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,83,0,0.04)_0%,transparent_60%)] pointer-events-none" />
        <div className="flex flex-col items-center gap-6 z-10 text-center">
          <Loader2 className="animate-spin text-[#FF5300]" size={42} />
          <div className="font-mono text-[10px] text-[#FF5300] uppercase tracking-[0.4em] animate-pulse">
            INITIATING INTELLIGENCE CORE // DECRYPTING CACHE
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className={cn("h-screen bg-[#06090e] flex flex-col items-center justify-center p-8 relative overflow-hidden scanline", !isDarkMode ? "light-theme" : "dark-theme")}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,83,0,0.06)_0%,transparent_70%)] pointer-events-none" />
        
        {/* Decorative micro corners & metrics for an intelligence terminal */}
        <div className="absolute top-6 left-6 font-mono text-[9px] text-[#FF5300]/50 uppercase tracking-widest hidden md:block">
          SECURE SECTOR // ACCESS PORTAL 5.513
        </div>
        <div className="absolute top-6 right-6 font-mono text-[9px] text-slate-400/50 uppercase tracking-widest hidden md:block">
          SYS_TIME: {new Date().toISOString().replace('T', ' ').substring(0, 19)} UTC
        </div>
        <div className="absolute bottom-6 left-6 font-mono text-[8px] text-slate-500/40 max-w-xs hidden md:block">
          CONFIDENTIAL FOR INTERNAL DOTLUMEN USE ONLY. UNAUTHORIZED ACCESS SUBJECT TO SEVERE SECURE LEVEL AUDIT.
        </div>

        <div className="max-w-md w-full bg-[#0c1017] rounded-xl p-8 border border-white/10 shadow-2xl text-center space-y-8 relative z-10">
          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[#FF5300] rounded-tl" />
          <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-[#FF5300] rounded-tr" />
          <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-[#FF5300] rounded-bl" />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[#FF5300] rounded-br" />

          <div className="py-4 flex justify-center">
            <LumenLogo className="h-12 w-auto animate-pulse" isDarkMode={isDarkMode} />
          </div>

          <div className="space-y-2">
            <div className="text-[10px] text-[#FF5300] tracking-[0.4em] font-mono font-bold uppercase">SECURE CLOUD CONTEXT</div>
            <h2 className="text-3xl font-bold tracking-tighter text-white uppercase font-sans">dotLumen Intelligence</h2>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">Strategic Intelligence Platform</p>
          </div>
          
          <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
            Autonomous crawling, IP core tracking, gap discovery, and defensive scenario synthesis command deck.
          </p>
          
          {authError && (
            <div className="p-3 bg-red-950/20 text-red-400 rounded border border-red-500/20 text-[11px] font-mono text-center">
              [CRITICAL] AUTH EXCEPTION: {authError}
            </div>
          )}

          <div className="space-y-3 pt-2">
            <button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="w-full py-3.5 px-6 bg-[#FF5300] hover:bg-[#ff651c] disabled:bg-neutral-800 text-white text-[11px] uppercase tracking-widest font-mono font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF5300]/10 hover:shadow-[#FF5300]/25 cursor-pointer"
            >
              <LogIn size={14} />
              {isLoggingIn ? "CONNECTING..." : "Authenticate with Google"}
            </button>
            <button
              onClick={async () => {
                setIsLoggingIn(true);
                try {
                  await signInAnonymously(auth);
                } catch (e) {
                  console.log("[System] Guest analyst session started in resilient local mode.");
                  setUser({
                    email: 'guest@dotlumen.com',
                    photoURL: null,
                    uid: 'guest-user-123'
                  });
                } finally {
                  setIsLoggingIn(false);
                }
              }}
              className="w-full py-3.5 px-6 bg-[#121926] hover:bg-[#1a2336] text-slate-300 hover:text-white text-[11px] uppercase tracking-widest font-mono font-bold rounded-lg transition-all flex items-center justify-center gap-2 border border-white/5 cursor-pointer"
            >
              Continue as Guest Analyst
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex h-screen bg-[#06090e] text-slate-100 font-sans overflow-hidden relative", !isDarkMode ? "light-theme" : "dark-theme")}>
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-[#090c12] text-[#E4E3E0] transition-all duration-300 flex flex-col border-r border-white/10 z-20 shadow-2xl",
          isSidebarCollapsed ? "w-20" : "w-72"
        )}
      >
        <div className="p-6 flex items-center justify-center border-b border-white/5">
          {isSidebarCollapsed ? (
            <div className="w-10 h-10 flex items-center justify-center">
              {/* Only show the dots grid of LumenLogo for super slick collapsed state */}
              <svg viewBox="0 0 52 38" className="h-6 w-auto animate-pulse" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="8" cy="8" r="3.5" fill={isDarkMode ? "rgba(241, 245, 249, 0.16)" : "rgba(15, 23, 42, 0.12)"} />
                <circle cx="20" cy="8" r="3.5" fill={isDarkMode ? "rgba(241, 245, 249, 0.16)" : "rgba(15, 23, 42, 0.12)"} />
                <circle cx="32" cy="8" r="3.5" fill="#FF5300" />
                <circle cx="44" cy="8" r="3.5" fill={isDarkMode ? "rgba(241, 245, 249, 0.16)" : "rgba(15, 23, 42, 0.12)"} />

                <circle cx="8" cy="20" r="3.5" fill={isDarkMode ? "rgba(241, 245, 249, 0.16)" : "rgba(15, 23, 42, 0.12)"} />
                <circle cx="20" cy="20" r="3.5" fill={isDarkMode ? "rgba(241, 245, 249, 0.16)" : "rgba(15, 23, 42, 0.12)"} />
                <circle cx="32" cy="20" r="3.5" fill="#FF5300" />
                <circle cx="44" cy="20" r="3.5" fill={isDarkMode ? "rgba(241, 245, 249, 0.16)" : "rgba(15, 23, 42, 0.12)"} />

                <circle cx="8" cy="32" r="3.5" fill={isDarkMode ? "rgba(241, 245, 249, 0.16)" : "rgba(15, 23, 42, 0.12)"} />
                <circle cx="20" cy="32" r="3.5" fill="#FF5300" />
                <circle cx="32" cy="32" r="3.5" fill="#FF5300" />
                <circle cx="44" cy="32" r="3.5" fill={isDarkMode ? "rgba(241, 245, 249, 0.16)" : "rgba(15, 23, 42, 0.12)"} />
              </svg>
            </div>
          ) : (
            <div className="flex flex-col gap-1 w-full items-start pl-2">
              <LumenLogo className="h-8 w-auto" isDarkMode={isDarkMode} />
              <div className="text-[9px] text-[#FF5300] tracking-[0.45em] font-mono font-bold uppercase pl-1 mt-0.5">
                INTELLIGENCE
              </div>
            </div>
          )}
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-8 overflow-y-auto">
          <NavItem 
            icon={<Rss size={20} />} 
            label="Innovation intel" 
            active={activeTab === 'innovation'} 
            onClick={() => setActiveTab('innovation')} 
            collapsed={isSidebarCollapsed}
          />
          <NavItem 
            icon={<FileText size={20} />} 
            label="Patent intelligence" 
            active={activeTab === 'patents'} 
            onClick={() => setActiveTab('patents')} 
            collapsed={isSidebarCollapsed}
          />
          <NavItem 
            icon={<TrendingUp size={20} />} 
            label="Market intelligence" 
            active={activeTab === 'market'} 
            onClick={() => setActiveTab('market')} 
            collapsed={isSidebarCollapsed}
          />
          <NavItem 
            icon={<Briefcase size={20} />} 
            label="Startup & Investment" 
            active={activeTab === 'investment'} 
            onClick={() => setActiveTab('investment')} 
            collapsed={isSidebarCollapsed}
          />
          <NavItem 
            icon={<MessageSquareText size={20} />} 
            label="Strategic copilot" 
            active={activeTab === 'copilot'} 
            onClick={() => setActiveTab('copilot')} 
            collapsed={isSidebarCollapsed}
          />
          <NavItem 
            icon={<BrainCircuit size={20} />} 
            label="Convergence engine" 
            active={activeTab === 'convergence'} 
            onClick={() => setActiveTab('convergence')} 
            collapsed={isSidebarCollapsed}
          />
          <NavItem 
            icon={<BarChart3 size={20} />} 
            label="AI GTM strategist" 
            active={activeTab === 'gtm'} 
            onClick={() => setActiveTab('gtm')} 
            collapsed={isSidebarCollapsed}
          />
          <NavItem 
            icon={<Sliders size={20} />} 
            label="Scenario sandbox" 
            active={activeTab === 'sandbox'} 
            onClick={() => setActiveTab('sandbox')} 
            collapsed={isSidebarCollapsed}
          />
        </nav>

        <div className="p-6 border-t border-white/5 space-y-4">
          <button 
            onClick={() => setSidebarCollapsed(!isSidebarCollapsed)}
            className="w-full mb-2 flex items-center justify-center p-3 hover:bg-white/5 rounded-lg text-white/40 text-[10px] uppercase font-mono font-bold tracking-widest transition-colors cursor-pointer"
          >
            {isSidebarCollapsed ? "→" : "Collapse Sidebar"}
          </button>
          {!isSidebarCollapsed && (
            <div className="px-3 py-3 bg-white/5 rounded-lg border border-white/5">
              <div className="text-[9px] font-mono font-bold text-slate-500 uppercase mb-2 tracking-widest">dotLumen Core Status</div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-slate-300">NODE PULSE: ACTIVE_HEURISTIC</span>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Header */}
        <header className="h-20 border-b border-white/5 bg-[#090c12] px-10 flex items-center justify-between z-10 shadow-sm shrink-0">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-xl w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Query Intelligence Graph..." 
                className="w-full bg-[#121926] border border-white/5 rounded-xl py-2.5 pl-12 pr-6 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5300]/40 transition-all font-mono"
              />
            </div>
          </div>
          <div className="flex items-center gap-8">
            {/* Theme Toggle System Switch */}
            <div className="flex items-center gap-2 mr-2">
              <span className="text-[8px] font-mono text-slate-400 font-bold uppercase tracking-wider hidden md:inline">SYS_THEME //</span>
              <button
                onClick={() => setIsDarkMode(prev => !prev)}
                className="relative inline-flex h-6 w-12 items-center rounded-full bg-[#121926] transition-all focus:outline-none cursor-pointer border border-white/5 hover:border-[#FF5300]/30 shadow-inner"
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                <span className="sr-only">Toggle Theme</span>
                <span
                  className={cn(
                    "flex h-4.5 w-4.5 items-center justify-center rounded-full transition-transform duration-300 shadow",
                    isDarkMode ? "translate-x-6 bg-indigo-950 border border-indigo-400/30" : "translate-x-0.5 bg-[#FF5300] border border-orange-400/40"
                  )}
                >
                  {isDarkMode ? (
                    <Moon size={9} className="text-indigo-400" />
                  ) : (
                    <Sun size={9} className="text-white" />
                  )}
                </span>
              </button>
            </div>

            <div className="flex flex-col items-end">
              <div className="text-[9px] uppercase text-[#FF5300] tracking-widest leading-none mb-1 font-mono font-bold">SECURE SECTOR // ANALYST</div>
              <div className="text-xs text-slate-300 flex items-center gap-1.5 font-bold font-mono">
                {user.email?.split('@')[0].toUpperCase()}
              </div>
            </div>
            <div className="h-8 w-[1px] bg-white/10" />
            <div className="flex items-center gap-3">
              <button 
                onClick={handleLogout}
                className="p-2 hover:bg-white/5 rounded-lg transition-all text-slate-400 hover:text-[#FF5300] cursor-pointer"
                title="Sign Out"
              >
                <LogOut size={18} />
              </button>
              <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.email || 'GU'}&background=FF5300&color=fff`} className="w-9 h-9 rounded-full border border-white/10 shadow" referrerPolicy="no-referrer" />
            </div>
          </div>
        </header>

        {/* Dynamic Viewport */}
        <div className="flex-1 overflow-auto bg-[#06090e] scroll-smooth relative">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="h-full w-full"
            >
              <TabContent 
                tab={activeTab} 
                knowledgeBase={knowledgeBase} 
                onUpload={handleFileUpload}
                onDeleteKB={deleteFromKB}
                isUploading={isUploading}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, collapsed }: { 
  icon: React.ReactNode, 
  label: string, 
  active: boolean, 
  onClick: () => void,
  collapsed: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-4 w-full p-4 rounded-xl transition-all duration-300 group relative cursor-pointer",
        active ? "bg-[#FF5300] text-white shadow-lg shadow-[#FF5300]/20 scale-[1.02]" : "hover:bg-white/5 text-white/40"
      )}
    >
      <div className={cn("transition-all duration-300", active ? "text-white scale-110" : "group-hover:text-white flex items-center justify-center")}>
        {icon}
      </div>
      {!collapsed && (
        <span className={cn(
          "text-[12px] uppercase tracking-widest transition-all font-mono",
          active ? "font-bold opacity-100" : "opacity-60 group-hover:opacity-100"
        )}>
          {label}
        </span>
      )}
      {collapsed && (
         <div className="absolute left-full ml-4 px-3 py-2 bg-black text-white text-[10px] uppercase tracking-widest rounded shadow-xl opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none transition-all z-50 whitespace-nowrap border border-white/10 font-bold">
            {label}
         </div>
      )}
    </button>
  );
}

function TabContent({ 
  tab, 
  knowledgeBase, 
  onUpload, 
  onDeleteKB,
  isUploading 
}: { 
  tab: Tab, 
  knowledgeBase: KBFile[], 
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void,
  onDeleteKB: (i: number) => void,
  isUploading: boolean
}) {
  switch (tab) {
    case 'innovation':
      return <ResearchFeed knowledgeBase={knowledgeBase} />;
    case 'patents':
      return <PatentIntelligenceEngine />;
    case 'market':
      return <MarketIntelligenceEngine />;
    case 'investment':
      return <InvestmentIntelligence />;
    case 'copilot':
      return <StrategicReasoningEngine knowledgeBase={knowledgeBase} />;
    case 'convergence':
      return <IntelligenceGraph />;
    case 'gtm':
      return <GTMStrategy knowledgeBase={knowledgeBase} onUpload={onUpload} onDeleteKB={onDeleteKB} isUploading={isUploading} />;
    case 'sandbox':
      return <ScenarioSandbox />;
    default:
      return null;
  }
}

// Removed direct SDK usage from client for security and reliability
// import { GoogleGenAI } from "@google/genai";
// const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

function TabPlaceholder({ name }: { name: string }) {
  return (
    <div className="h-full flex items-center justify-center flex-col gap-4 text-gray-400">
       <div className="text-xs uppercase tracking-[0.5em] font-bold">{name} Module</div>
       <div className="text-sm">System currently populating intelligence cache...</div>
    </div>
  );
}
