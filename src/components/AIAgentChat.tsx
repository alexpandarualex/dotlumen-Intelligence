import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Brain, Paperclip, Search, ListFilter, Terminal, Loader2, Database, ShieldAlert } from 'lucide-react';
import { KBFile } from '../App';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import axios from 'axios';

// Removed direct SDK usage from client for security and reliability
// const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  role: 'user' | 'assistant';
  content: string;
  type?: 'text' | 'analysis' | 'code' | 'system';
}

export default function AIAgentChat({ knowledgeBase = [] }: { knowledgeBase?: KBFile[] }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Sistemul de consultanță strategică DotLumen este activ. Sunt consultantul tău cu peste 20 de ani de experiență în tehnologii asistive pentru nevăzători. Cum te pot ajuta să navighezi complexitatea R&D astăzi?", type: 'text' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Tools for AI to Query Firestore
  const tools = [
    {
      functionDeclarations: [
        {
          name: "get_research_signals",
          description: "Search the intelligence database for research papers, scientific journals, and technical patents related to assistive technology, SLAM, and computer vision.",
          parameters: {
            type: "OBJECT",
            properties: {
              searchQuery: { type: "STRING", description: "Optional keywords to filter signals." },
              count: { type: "NUMBER", description: "Number of signals to retrieve (default 5)." }
            }
          }
        },
        {
          name: "get_strategic_alerts",
          description: "Retrieve recent strategic alerts and CEO briefing contexts related to market changes, R&D pivots, and critical system status.",
          parameters: {
            type: "OBJECT",
            properties: {
              limit_count: { type: "NUMBER", description: "Number of alerts to retrieve (default 5)." }
            }
          }
        },
        {
          name: "get_gtm_intel",
          description: "Retrieve Go-To-Market (GTM) intelligence for a specific country including legislation, subsidies, and local stakeholder data.",
          parameters: {
            type: "OBJECT",
            properties: {
              country: { type: "STRING", description: "Country name or code (e.g., 'Romania', 'UK')." },
              category: { type: "STRING", description: "Specific category: 'legislation', 'subsidies', 'stakeholders'." }
            },
            required: ["country"]
          }
        }
      ]
    }
  ];

  const toolHandlers: Record<string, Function> = {
    get_research_signals: async (args: { searchQuery?: string; count?: number }) => {
      const q = query(collection(db, "research"), orderBy("publishedAt", "desc"), limit(args.count || 5));
      const snapshot = await getDocs(q);
      let data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      if (args.searchQuery) {
        const lowerQuery = args.searchQuery.toLowerCase();
        data = data.filter((item: any) => 
          (item.title && item.title.toLowerCase().includes(lowerQuery)) || 
          (item.summary && item.summary.toLowerCase().includes(lowerQuery))
        );
      }
      return data;
    },
    get_strategic_alerts: async (args: { limit_count?: number }) => {
      const q = query(collection(db, "alerts"), orderBy("timestamp", "desc"), limit(args.limit_count || 5));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    },
    get_gtm_intel: async (args: { country: string; category?: string }) => {
      return {
        country: args.country,
        category: args.category || "all",
        data: `Informații strategice despre ${args.country}: Reglementări EAA clare, subsidii active prin sistemele naționale de sănătate, asociații de nevăzători influente.`
      };
    }
  };

  async function handleSend() {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const maxRetries = 3;
    let attempt = 0;

    async function executeChat(currentInput: string, isToolResponse = false) {
      try {
        const knowledgeContext = knowledgeBase.length > 0
          ? `\n[INTERNAL KNOWLEDGE BASE CONTEXT]\nUrmătoarele documente au fost încărcate în platformă de utilizator și trebuie folosite pentru a informa consultanța:\n${knowledgeBase.map(f => `Document: ${f.name}\nConținut (Sinteză): ${f.content}`).join('\n---\n')}\n`
          : "";

        const chatResponse = await axios.post('/api/ai/chat', {
          message: isToolResponse ? currentInput : userMessage,
          systemInstruction: `Ești un Consultant Strategic Senior cu peste 20 de ani de experiență în expansiunea globală a tehnologiilor asistive (Go-To-Market Specialist), specializat în piața Europeană (UE, EEA, UK) și soluții Deep Tech/AI pentru nevăzători. Lucrezi pentru DotLumen.

${knowledgeContext}

Expertiza ta include:
- Strategii Go-To-Market (GTM) pentru produse inovatoare.
- Navigarea legislației complexe (Directiva Europeană privind Accesibilitatea - EAA).
- Identificarea oportunităților de subvenționare și decontare prin sistemele publice de sănătate.
- Analiza rețelelor de influență (asociații, clinici, stakeholders).
- Co-proiectare hardware, software, senzori și viziune computerizată (R&D).

Folosește instrumentele puse la dispoziție pentru a interoga baza de date de cercetare, alertele strategice și inteligența GTM.
Răspunde în limba în care ești întrebat (implicit Română). Fii strategic, orientat spre acțiune și foarte precis din punct de vedere tehnic și legislativ.
Dacă utilizatorul dorește să extindă afacerea într-o țară nouâ, oferă o strategie clară, pas-cu-pas, bazată pe date din teren.`,
          tools: tools,
          history: [] // Add history tracking if needed
        });
        
        let result = chatResponse.data;
        let aiResponse = result;
        let functionCalls = aiResponse.functionCalls;

        let iterations = 0;
        while (functionCalls && functionCalls.length > 0 && iterations < 5) {
          iterations++;
          const currentCalls = functionCalls;
          setMessages(prev => [...prev, { role: 'assistant', content: `INTEROGARE_BAZĂ_DATE: Procesarea semnalelor ${currentCalls.map(f => f.name).join(', ')}...`, type: 'system' }]);
          
          const toolOutputs = await Promise.all(currentCalls.map(async (call) => {
            const handler = toolHandlers[call.name];
            if (handler) {
              try {
                const data = await handler(call.args);
                return {
                  functionResponse: {
                    name: call.name,
                    response: { data }
                  }
                };
              } catch (e) {
                return {
                  functionResponse: {
                    name: call.name,
                    response: { error: "Query failed" }
                  }
                };
              }
            }
            return null;
          }));

          const toolResponse = await axios.post('/api/ai/chat', {
            message: toolOutputs.filter(o => o !== null).map(o => JSON.stringify(o)).join('\n'),
            // Note: chat state (history) would need to be managed for multi-turn tool use in a real proxy
            // For now, we'll keep it simple as it was before but proxied.
          });
          result = toolResponse.data;
          aiResponse = result;
          functionCalls = aiResponse.functionCalls;
        }

        const finalContent = aiResponse.text;
        setMessages(prev => [...prev, { role: 'assistant', content: finalContent, type: 'analysis' }]);
      } catch (err: any) {
        console.error(`Prompt Attempt ${attempt + 1} Error:`, err);
        const isOverloaded = err?.message?.includes("503") || err?.message?.includes("overloaded") || err?.message?.includes("high demand");
        
        if (isOverloaded && attempt < maxRetries) {
          attempt++;
          const delay = Math.pow(2, attempt) * 1500;
          await new Promise(r => setTimeout(r, delay));
          return executeChat(currentInput, isToolResponse);
        }

        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: isOverloaded 
            ? "CRITICAL_ERROR: Nucleul neural este supraîncărcat în acest moment. Vă rugăm să reveniți peste câteva minute." 
            : "ERROR_NODE_FAULT: Legătura cu nucleul inteligent a fost întreruptă. Verificați starea sistemului.", 
          type: 'text' 
        }]);
      }
    }

    await executeChat(userMessage);
    setIsLoading(false);
  }

  return (
    <div className="h-full flex flex-col md:flex-row gap-10 p-4 md:p-10 max-w-7xl mx-auto w-full overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex-1 flex flex-col bg-white border border-line-base rounded-3xl shadow-2xl overflow-hidden relative min-h-0"
      >
        <div className="p-5 bg-ink-base text-white flex items-center justify-between border-b border-white/5">
           <div className="flex items-center gap-4">
             <div className="w-10 h-10 bg-accent-base rounded-2xl flex items-center justify-center shadow-lg transform -rotate-3 transition-transform hover:rotate-0">
               <Brain size={20} className="text-ink-base" />
             </div>
             <div>
               <div className="text-[10px] uppercase tracking-[0.3em] font-black leading-none mb-1 text-white/60">Module: Strategic Research Copilot</div>
               <span className="text-xs uppercase tracking-widest font-bold">AlphaSense-Inspired Cognitive Interface</span>
             </div>
           </div>
           <div className="hidden lg:flex items-center gap-6 text-[10px] font-bold">
              <span className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" /> 
                <span className="text-white/60">DB SYNC ACTIVE</span>
              </span>
              <span className="opacity-40">MODEL: GEMINI FLASH R&D</span>
           </div>
        </div>

        <div className="flex-1 overflow-auto p-4 md:p-8 space-y-8 custom-scrollbar" ref={scrollRef}>
          <AnimatePresence mode="popLayout">
            {messages.map((m, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4 md:gap-6 max-w-[95%] md:max-w-[90%]",
                  m.role === 'assistant' ? 'items-start mr-auto' : 'items-start ml-auto flex-row-reverse'
                )}
              >
                <div className={cn(
                  "w-8 h-8 md:w-10 md:h-10 rounded-2xl shrink-0 flex items-center justify-center shadow-md transition-all hover:scale-105",
                  m.role === 'assistant' 
                    ? m.type === 'system' ? 'bg-accent-base text-white' : 'bg-ink-base text-white' 
                    : 'bg-gray-100 text-ink-base border border-line-base'
                )}>
                  {m.role === 'assistant' 
                    ? m.type === 'system' ? <Database size={16} /> : <Bot size={20} /> 
                    : <User size={20} />}
                </div>
                <div className={cn(
                  "rounded-3xl p-4 md:p-6 text-sm leading-relaxed shadow-sm transition-all hover:shadow-md",
                  m.role === 'assistant' 
                    ? m.type === 'analysis' 
                      ? 'bg-gray-50 border border-line-base font-medium text-base leading-snug rounded-tl-none' 
                      : m.type === 'system' 
                        ? 'bg-ink-base/5 border-dashed border-ink-base/20 text-[10px] uppercase tracking-widest font-bold'
                        : 'bg-white border border-line-base rounded-tl-none' 
                    : 'bg-ink-base text-white font-sans rounded-tr-none'
                )}>
                  <div className="whitespace-pre-wrap">{m.content}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 items-center pl-10 md:pl-16 text-gray-400 text-[10px] uppercase tracking-[0.4em] font-black">
               <div className="flex gap-1.5">
                 <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1.5 h-1.5 bg-accent-base rounded-full" />
                 <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="w-1.5 h-1.5 bg-accent-base rounded-full" />
                 <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="w-1.5 h-1.5 bg-accent-base rounded-full" />
               </div>
               Neural Analysis Engine...
            </motion.div>
          )}
        </div>

        <div className="p-4 md:p-8 border-t border-line-base bg-gray-50/50">
           <div className="relative group">
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder="Interoghează baza de date sau solicită o analiză strategică..."
                className="w-full bg-white border border-line-base rounded-2xl p-4 md:p-6 pr-14 text-sm font-medium focus:ring-4 focus:ring-ink-base/5 focus:border-ink-base outline-none transition-all shadow-sm h-32 custom-scrollbar resize-none group-focus-within:shadow-xl group-focus-within:shadow-black/5"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="absolute right-4 bottom-4 p-3 bg-ink-base text-white rounded-xl hover:bg-black disabled:opacity-30 transition-all shadow-xl active:scale-90"
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
              </button>
           </div>
           <div className="flex flex-wrap items-center justify-between mt-4 gap-4 px-2 text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">
              <div className="flex gap-4 md:gap-6">
                 <button className="flex items-center gap-2 hover:text-accent-base transition-colors" onClick={() => setInput("Care sunt cele mai recente direcții în cercetarea SLAM?")}><Search size={12} /> QUERY RESEARCH</button>
                 <button className="flex items-center gap-2 hover:text-accent-base transition-colors" onClick={() => setInput("Arată-mi ultimele alerte strategice.")}><ShieldAlert size={12} /> SYSTEM ALERTS</button>
                 <button className="flex items-center gap-2 hover:text-accent-base transition-colors"><Terminal size={12} /> EXEC CMD</button>
              </div>
              <div className="flex items-center gap-2 text-green-600/60"><Database size={12} /> FIRESTORE SYNC OK</div>
           </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full md:w-80 space-y-6 md:space-y-10 h-full flex flex-col"
      >
         <div className="bg-white border border-line-base rounded-3xl p-6 md:p-8 shadow-sm flex flex-col h-full space-y-6 md:space-y-8">
            <div className="flex items-center gap-3 border-b border-line-base pb-4">
               <Sparkles size={18} className="text-accent-base" />
               <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] font-black">Interogări Sugerate</h3>
            </div>
            
            <div className="flex-1 overflow-auto custom-scrollbar space-y-3">
               <SuggestionItem 
                 onClick={() => setInput("Care sunt cele mai recente cercetări despre SLAM monocular în contextul nevăzătorilor?")}
                 label="Analizează cercetările recente SLAM monocular" 
               />
               <SuggestionItem 
                 onClick={() => setInput("Ce alerte strategice critice au fost generate în ultimele 24 de ore?")}
                 label="Verifică alertele strategice recente" 
               />
               <SuggestionItem 
                 onClick={() => setInput("Există brevete noi în baza de date legate de senzori de adâncime miniaturalizați?")}
                 label="Caută brevete senzori de adâncime" 
               />
               <SuggestionItem 
                 onClick={() => setInput("Sinteză rapidă: Starea ecosistemului hardware AR pentru 2026.")}
                 label="Sinteză ecosistem AR 2026" 
               />
            </div>

            <div className="pt-6 md:pt-8 border-t border-line-base">
               <div className="text-[10px] font-mono text-gray-400 uppercase tracking-[0.3em] font-black mb-6 flex items-center justify-between">
                 <span>Context_Agent</span>
                 <div className="flex gap-1">
                   <div className="w-1 h-1 bg-green-500 rounded-full" />
                   <div className="w-1 h-1 bg-green-500 rounded-full opacity-50" />
                   <div className="w-1 h-1 bg-green-500 rounded-full opacity-20" />
                 </div>
               </div>
               <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] bg-gray-50 p-4 rounded-xl border border-line-base">
                     <span className="text-gray-500 font-bold uppercase">Expertise</span>
                     <span className="font-black text-ink-base">20Y+_Assistive</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] bg-gray-50 p-4 rounded-xl border border-line-base">
                     <span className="text-gray-500 font-bold uppercase">Status</span>
                     <span className="font-black text-green-600">FULLY_SYNCED</span>
                  </div>
               </div>
            </div>
         </div>
      </motion.div>
    </div>
  );
}

function SuggestionItem({ label, onClick }: { label: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="w-full text-left p-4 rounded-xl border border-line-base bg-white hover:border-accent-base/40 hover:bg-gray-50 text-[11px] leading-snug text-gray-600 transition-all flex items-center gap-3 group shadow-sm hover:shadow-md hover:-translate-y-0.5"
    >
       <div className="shrink-0 transition-transform group-hover:scale-110">
         <ArrowIcon />
       </div>
       <span className="group-hover:text-ink-base font-medium">{label}</span>
    </button>
  );
}

function ArrowIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 opacity-20">
      <path d="M1 7L7 1M7 1H2M7 1V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

