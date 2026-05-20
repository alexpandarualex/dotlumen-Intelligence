import React from 'react';
import { 
  FileText, 
  Users, 
  Target, 
  ShieldCheck, 
  BarChart3, 
  Map, 
  Info, 
  ClipboardList, 
  ArrowRight,
  ChevronRight,
  Globe,
  Building2,
  Euro,
  Radio,
  Calendar,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { CompetitorMetricsChart, DemographicsBarChart, GTMTimelineChart, MarketSharePieChart } from './GTMCharts';

interface BlueprintReportProps {
  report: any;
}

const LinkRenderer = ({ text }: { text: string }) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);
  
  return (
    <span>
      {parts.map((part, i) => 
        urlRegex.test(part) ? (
          <a 
            key={i} 
            href={part} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-accent-base hover:underline inline-flex items-center gap-1 font-bold"
          >
            {part.replace(/^https?:\/\//, '').split('/')[0]} <ExternalLink size={10} />
          </a>
        ) : part
      )}
    </span>
  );
};

const TableHeader = ({ children }: { children: React.ReactNode }) => (
  <th className="py-4 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider border-b border-line-base/10">
    {children}
  </th>
);

const TableCell = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <td className={cn("py-4 px-4 text-[13px] text-ink-base border-b border-line-base/5", className)}>
    {children}
  </td>
);

export default function BlueprintReport({ report }: BlueprintReportProps) {
  if (!report || !report.meta) return null;

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* 0. Header & Meta */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b-2 border-ink-base pb-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
             <div className="px-3 py-1 bg-accent-base text-white text-[10px] font-bold uppercase tracking-widest rounded-sm">
               {report.meta.status}
             </div>
             <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
               v{report.meta.version} • {report.meta.date}
             </div>
          </div>
          <h1 className="text-5xl font-black text-ink-base uppercase tracking-tighter leading-none">
            {report.meta.reportName}
          </h1>
          <div className="mt-4 flex items-center gap-2 text-gray-500">
            <Users size={16} />
            <span className="text-sm font-medium">Author: {report.meta.author}</span>
          </div>
        </div>
        <div className="hidden lg:block text-right">
          <div className="text-6xl font-black text-accent-base/10 leading-none">.LUMEN</div>
          <div className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.5em]">STRATEGIC_INTEL</div>
        </div>
      </div>

      {/* 1. Executive Summary */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-ink-base text-white rounded-xl flex items-center justify-center font-bold">1</div>
           <h2 className="text-2xl font-black uppercase tracking-tight text-ink-base">Executive Summary</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {report.executiveSummary?.map((p: string, i: number) => (
              <p key={i} className="text-[16px] text-gray-600 leading-relaxed font-medium">
                <LinkRenderer text={p} />
              </p>
            ))}
            
            {report.radarData && (
              <div className="mt-10 p-10 bg-white border border-line-base rounded-2xl shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <BarChart3 size={20} className="text-accent-base" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Competitive_Benchmarking</span>
                </div>
                <CompetitorMetricsChart data={report.radarData} />
              </div>
            )}
          </div>
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gray-50 p-8 rounded-[2rem] border border-line-base/50 flex flex-col justify-center gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-accent-base/10 text-accent-base rounded-xl">
                  <Target size={24} />
                </div>
                <div className="text-[11px] uppercase font-bold text-gray-400 tracking-widest">Strategic Verdict</div>
              </div>
              <p className="text-2xl font-bold text-ink-base leading-tight">
                "{report.readinessReason}"
              </p>
            </div>

            <div className="bg-ink-base text-white p-8 rounded-[2rem] space-y-6">
               <div className="text-[10px] font-bold text-accent-base uppercase tracking-widest">TAM_ESTIMATES_2026</div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="text-[9px] text-gray-400 uppercase font-bold">Total User Pot.</div>
                    <div className="text-xl font-bold">{report.tam?.total || report.countryBasics?.viPop || 'N/A'}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[9px] text-gray-400 uppercase font-bold">Growth Est.</div>
                    <div className="text-xl font-bold text-accent-base">{report.tam?.growth || '+2.4%'}</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Country Basics */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-ink-base text-white rounded-xl flex items-center justify-center font-bold">2</div>
           <h2 className="text-2xl font-black uppercase tracking-tight text-ink-base">Country Basics</h2>
        </div>

        <div className="space-y-10">
          <div className="prose prose-sm font-sans text-gray-600 max-w-none">
            <h3 className="text-lg font-black text-ink-base uppercase tracking-wider mb-4">2.1 Introduction</h3>
            <p className="text-base leading-relaxed">{report.countryBasics?.introduction}</p>
          </div>

          <div className="space-y-8">
            <h3 className="text-lg font-black text-ink-base uppercase tracking-wider">2.2 Visually Impaired Demographics</h3>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Population Baseline */}
              <div className="xl:col-span-2 bg-white border border-line-base p-6 rounded-2xl space-y-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Globe size={16} className="text-accent-base" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">1. Population Baseline & VI Prevalence</span>
                  </div>
                  <div className="text-[9px] font-bold text-gray-300">Data Visualization Source: WHO Vision Atlas</div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr>
                          <TableHeader>Segment</TableHeader>
                          <TableHeader>Value</TableHeader>
                          <TableHeader>% / Rate</TableHeader>
                        </tr>
                      </thead>
                      <tbody>
                        {[...(report.countryBasics?.demographics?.populationBaseline || []), ...(report.countryBasics?.demographics?.prevalence || [])].map((row: any, i: number) => (
                          <tr key={i}>
                            <TableCell className="font-bold">{row.segment}</TableCell>
                            <TableCell className="font-bold text-gray-500">{row.value}</TableCell>
                            <TableCell className="font-medium">{row.rate}</TableCell>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-gray-50/50 p-4 rounded-xl border border-line-base/20">
                    <div className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mb-4 text-center">Segment Distribution</div>
                    <DemographicsBarChart data={[...(report.countryBasics?.demographics?.populationBaseline || []), ...(report.countryBasics?.demographics?.prevalence || [])]} />
                  </div>
                </div>
              </div>

              {/* Leading Causes */}
              <div className="bg-white border border-line-base p-6 rounded-2xl space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Radio size={16} className="text-accent-base" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">2. Leading Causes of Vision Loss</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <TableHeader>Cause</TableHeader>
                        <TableHeader>%</TableHeader>
                      </tr>
                    </thead>
                    <tbody>
                      {report.countryBasics?.demographics?.leadingCauses?.map((row: any, i: number) => (
                        <tr key={i}>
                          <TableCell className="font-bold">{row.segment}</TableCell>
                          <TableCell className="font-bold text-accent-base">{row.rate}</TableCell>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Headline Insights */}
            <div className="bg-ink-base text-white p-10 rounded-[2rem] shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5"><Info size={120} /></div>
              <div className="relative z-10 space-y-6">
                <h3 className="text-lg font-bold uppercase tracking-widest text-accent-base">2.3 Headline Demographic Insights</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                  {report.countryBasics?.headlineInsights?.map((insight: string, i: number) => (
                    <li key={i} className="flex gap-4">
                      <div className="shrink-0 w-6 h-6 bg-accent-base/20 rounded-full flex items-center justify-center text-accent-base text-[10px] font-bold">
                        {i + 1}
                      </div>
                      <p className="text-[15px] text-gray-300 font-medium leading-relaxed">{insight}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Paying Customer Research */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-ink-base text-white rounded-xl flex items-center justify-center font-bold">3</div>
           <h2 className="text-2xl font-black uppercase tracking-tight text-ink-base">Paying Customer Research</h2>
        </div>

        <div className="space-y-8">
          <div className="bg-white border border-line-base p-8 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold uppercase tracking-wider mb-8 flex items-center gap-2">
              <ClipboardList size={20} className="text-accent-base" />
              3.1 List of Programs
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <TableHeader>Program</TableHeader>
                    <TableHeader>Reimbursement / Funding</TableHeader>
                    <TableHeader>Attractiveness</TableHeader>
                    <TableHeader>Timeline</TableHeader>
                  </tr>
                </thead>
                <tbody>
                  {report.payingCustomerResearch?.programsSummary?.map((p: any, i: number) => (
                    <tr key={i}>
                      <TableCell className="font-bold text-accent-base truncate max-w-[200px]">{p.program}</TableCell>
                      <TableCell className="font-medium text-gray-600">{p.reimbursement}</TableCell>
                      <TableCell>
                        <span className={cn(
                          "px-3 py-1 rounded-sm font-bold text-[10px] uppercase tracking-widest",
                          p.attractiveness === 'H' ? "bg-green-100 text-green-700" :
                          p.attractiveness === 'M' ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
                        )}>
                          {p.attractiveness === 'H' ? 'High' : p.attractiveness === 'M' ? 'Medium' : 'Low'}
                        </span>
                      </TableCell>
                      <TableCell className="font-bold text-gray-400">{p.timeline}</TableCell>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {report.payingCustomerResearch?.programs?.map((p: any, i: number) => (
              <div key={i} className="bg-gray-50/50 p-8 rounded-2xl border border-line-base space-y-6">
                <div>
                  <div className="text-[10px] font-bold text-accent-base uppercase tracking-widest mb-2">Program_Detail_0{i+1}</div>
                  <h4 className="text-xl font-bold text-ink-base">{p.name}</h4>
                </div>
                <p className="text-[14px] text-gray-600 leading-relaxed font-medium"><LinkRenderer text={p.details} /></p>
                <div className="space-y-4">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Institution Owners</div>
                  <div className="space-y-2">
                    {p.owners?.map((owner: any, oi: number) => (
                      <div key={oi} className="flex items-center justify-between p-4 bg-white rounded-xl border border-line-base/50">
                        <div>
                          <div className="text-[13px] font-bold"><LinkRenderer text={owner.institution} /></div>
                          <div className="text-[11px] text-gray-400 font-medium">{owner.role}</div>
                        </div>
                        {owner.url && (
                          <a href={owner.url} target="_blank" rel="noopener noreferrer" className="text-accent-base hover:scale-110 transition-transform">
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-line-base/10">
                  <div className="text-[10px] font-bold text-accent-base uppercase mb-2">Why of Interest</div>
                  <p className="text-[13px] text-gray-500 font-medium leading-relaxed"><LinkRenderer text={p.whyOfInterest} /></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. End User Research */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-ink-base text-white rounded-xl flex items-center justify-center font-bold">4</div>
           <h2 className="text-2xl font-black uppercase tracking-tight text-ink-base">End User Research</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Organizations */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider flex items-center gap-2">
              <Building2 size={20} className="text-accent-base" />
              Support Organizations
            </h3>
            <div className="space-y-4">
              {report.endUserResearch?.organizations?.map((org: any, i: number) => (
                <div key={i} className="p-6 bg-white border border-line-base rounded-2xl hover:shadow-lg transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="font-bold text-ink-base">{org.name}</div>
                    <span className="text-[9px] font-bold uppercase tracking-widest bg-gray-100 px-2 py-1 rounded-sm">{org.type}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-[11px] mb-4">
                    <div className="text-gray-400 font-bold">Reach: <span className="text-ink-base">{org.reach}</span></div>
                    <div className="text-gray-400 font-bold">Region: <span className="text-ink-base">{org.region}</span></div>
                  </div>
                  <p className="text-[13px] text-gray-500 font-medium group-hover:text-ink-base transition-colors leading-relaxed"><LinkRenderer text={org.profile} /></p>
                </div>
              ))}
            </div>
          </div>

          {/* Influencers */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider flex items-center gap-2">
              <Sparkles size={20} className="text-accent-base" />
              Influencers
            </h3>
            <div className="space-y-4">
              {report.endUserResearch?.influencers?.map((inf: any, i: number) => (
                <div key={i} className="p-6 bg-white border border-line-base rounded-2xl hover:shadow-lg transition-all flex items-center gap-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-2xl font-bold text-gray-300">
                    {inf.name.charAt(0)}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between">
                      <div className="font-bold text-ink-base">{inf.name}</div>
                      <div className="text-accent-base text-[9px] font-bold uppercase">{inf.followers}</div>
                    </div>
                    <div className="text-[10px] text-gray-400 font-bold">{inf.channels}</div>
                    <p className="text-[12px] text-gray-500 font-medium"><LinkRenderer text={inf.knownFor} /></p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Events */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider flex items-center gap-2">
              <Calendar size={20} className="text-accent-base" />
              Events
            </h3>
            <div className="space-y-4">
              {report.endUserResearch?.events?.map((ev: any, i: number) => (
                <div key={i} className="p-6 bg-white border border-line-base rounded-2xl hover:shadow-lg transition-all">
                  <div className="flex justify-between items-center mb-4">
                    <div className="font-bold text-ink-base text-base">{ev.name}</div>
                    <div className="bg-ink-base text-white px-3 py-1 rounded-sm text-[9px] font-bold">{ev.date}</div>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-gray-400 mb-2 font-bold">
                    <div className="flex items-center gap-1"><Map size={12} /> {ev.location}</div>
                    <div className="flex items-center gap-1"><Users size={12} /> {ev.attendees}</div>
                  </div>
                  <p className="text-[13px] text-gray-500 font-medium leading-relaxed"><LinkRenderer text={ev.profile} /></p>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold uppercase tracking-wider flex items-center gap-2">
              <Euro size={20} className="text-accent-base" />
              Benefits
            </h3>
            <div className="space-y-4">
              {report.endUserResearch?.benefits?.map((ben: any, i: number) => (
                <div key={i} className="p-6 bg-accent-base/5 border border-accent-base/20 rounded-2xl space-y-4">
                  <div className="flex justify-between">
                    <div className="font-bold text-ink-base">{ben.name}</div>
                    <div className="text-accent-base font-bold text-base">{ben.amount}</div>
                  </div>
                  <div className="text-[11px] text-ink-base/60 bg-white/50 p-3 rounded-lg border border-accent-base/10">
                    <span className="font-bold uppercase text-[9px] mr-2">Eligibility:</span>
                    {ben.eligibility}
                  </div>
                  <p className="text-[13px] text-gray-500 font-medium leading-relaxed"><LinkRenderer text={ben.profile} /></p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Regulatory & Medical Device Context */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-ink-base text-white rounded-xl flex items-center justify-center font-bold">5</div>
           <h2 className="text-2xl font-black uppercase tracking-tight text-ink-base">Regulatory & Medical Context</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white border border-line-base p-8 rounded-2xl shadow-sm">
              <h3 className="text-lg font-bold uppercase tracking-wider mb-8 flex items-center gap-2">
                <ShieldCheck size={20} className="text-accent-base" />
                5.1 Key Legislation & Authorities
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <TableHeader>Item</TableHeader>
                      <TableHeader>Reference</TableHeader>
                      <TableHeader>Authority</TableHeader>
                      <TableHeader>Implication</TableHeader>
                    </tr>
                  </thead>
                  <tbody>
                    {report.regulatoryContext?.legislationAuthorities?.map((row: any, i: number) => (
                      <tr key={i}>
                        <TableCell className="font-bold">{row.item}</TableCell>
                        <TableCell className="font-bold text-[11px] text-gray-400"><LinkRenderer text={row.reference} /></TableCell>
                        <TableCell className="font-bold text-accent-base">{row.authority}</TableCell>
                        <TableCell className="text-gray-500 font-medium text-[12px] leading-relaxed"><LinkRenderer text={row.implication} /></TableCell>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-gray-50 rounded-2xl border border-line-base space-y-4">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">5.2 Device Classification</h4>
                <p className="text-[14px] text-ink-base font-medium leading-relaxed"><LinkRenderer text={report.regulatoryContext?.classificationPathway} /></p>
              </div>
              <div className="p-8 bg-white border border-line-base rounded-2xl space-y-4 shadow-sm">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">5.3 Strategy Decision</h4>
                <p className="text-[14px] text-ink-base font-medium leading-relaxed"><LinkRenderer text={report.regulatoryContext?.decisionProdKitMedKit} /></p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-1 bg-ink-base text-white p-8 rounded-2xl space-y-8 flex flex-col justify-center text-center">
            <div className="mx-auto w-16 h-16 bg-accent-base rounded-xl flex items-center justify-center shadow-xl">
              <ShieldCheck size={32} />
            </div>
            <div>
              <div className="text-4xl font-black text-accent-base">MDR_IIa</div>
              <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-2">Certified Standard</div>
            </div>
            <p className="text-[12px] text-gray-400 font-medium leading-relaxed">
              "Regulatory compliance ensures patient safety and clinician trust."
            </p>
          </div>
        </div>
      </section>

      {/* 6. Competitive & Distribution Landscape */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-ink-base text-white rounded-xl flex items-center justify-center font-bold">6</div>
           <h2 className="text-2xl font-black uppercase tracking-tight text-ink-base">Competitive & Distribution</h2>
        </div>

        <div className="space-y-8">
          <div className="bg-white border border-line-base p-8 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold uppercase tracking-wider mb-8 flex items-center gap-2">
              <BarChart3 size={20} className="text-accent-base" />
              6.1 AT Vendors Active
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <TableHeader>Company</TableHeader>
                    <TableHeader>Products</TableHeader>
                    <TableHeader>Distribution Model</TableHeader>
                    <TableHeader>Price Range</TableHeader>
                    <TableHeader>Notes</TableHeader>
                  </tr>
                </thead>
                <tbody>
                  {report.competitiveLandscape?.vendors?.map((v: any, i: number) => (
                    <tr key={i}>
                      <TableCell className="font-bold truncate max-w-[150px]">{v.company}</TableCell>
                      <TableCell className="font-medium">{v.products}</TableCell>
                      <TableCell className="font-bold text-[10px] uppercase text-gray-400">{v.model}</TableCell>
                      <TableCell className="font-black text-accent-base">{v.price}</TableCell>
                      <TableCell className="text-gray-500 font-medium text-[12px] leading-relaxed"><LinkRenderer text={v.notes} /></TableCell>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-10 bg-gray-50 rounded-2xl border border-line-base shadow-inner">
             <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="shrink-0 w-24 h-24 bg-white rounded-2xl border border-line-base flex items-center justify-center shadow-md">
                   <Globe size={40} className="text-ink-base" />
                </div>
                <div className="space-y-4">
                   <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">6.2 Distribution & Service Channels</h4>
                   <p className="text-xl text-ink-base font-bold leading-relaxed">
                     "{report.competitiveLandscape?.distributionChannels}"
                   </p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 7. Market Entry Plan */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-ink-base text-white rounded-xl flex items-center justify-center font-bold">7</div>
           <h2 className="text-2xl font-black uppercase tracking-tight text-ink-base">Market Entry Plan</h2>
        </div>

        <div className="bg-gray-50 p-12 rounded-2xl border border-line-base mb-12 shadow-inner">
            <div className="flex items-center gap-3 mb-10">
              <BarChart3 size={20} className="text-accent-base" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Market Expansion Projection</span>
            </div>
            <GTMTimelineChart phases={[report.marketEntryPlan?.phase1, report.marketEntryPlan?.phase2, report.marketEntryPlan?.phase3]} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[report.marketEntryPlan?.phase1, report.marketEntryPlan?.phase2, report.marketEntryPlan?.phase3].map((phase: any, i: number) => (
            <div key={i} className={cn(
              "p-8 rounded-2xl border space-y-6 relative overflow-hidden",
              i === 0 ? "bg-accent-base text-white border-accent-base shadow-lg" : "bg-white border-line-base shadow-sm"
            )}>
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl mb-4 shadow-md",
                i === 0 ? "bg-white text-accent-base" : "bg-ink-base text-white"
              )}>
                {i + 1}
              </div>
              <div>
                <div className={cn("text-[9px] font-bold uppercase tracking-widest mb-1 opacity-60", i === 0 ? "text-white" : "text-gray-400")}>
                  Phase_{i === 0 ? "0-6m" : i === 1 ? "6-18m" : "18m+"}
                </div>
                <h4 className="text-xl font-bold uppercase tracking-tight">{phase?.title}</h4>
              </div>
              <p className={cn("text-[14px] font-medium leading-relaxed opacity-80", i === 0 ? "text-white" : "text-gray-600")}>
                {phase?.description}
              </p>
              <ul className="space-y-3 pt-4">
                {phase?.actions?.map((act: string, ai: number) => (
                  <li key={ai} className="flex gap-3 text-[12px] items-start">
                    <ArrowRight size={14} className="shrink-0 mt-0.5 opacity-60" />
                    <span className="font-bold">{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Resource Estimates */}
          <div className="bg-white border border-line-base p-8 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold uppercase tracking-wider mb-8 flex items-center gap-2">
              <ClipboardList size={20} className="text-accent-base" />
              7.4 Resource Estimates
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <TableHeader>Activity</TableHeader>
                    <TableHeader>Est. Cost</TableHeader>
                    <TableHeader>Timeline</TableHeader>
                    <TableHeader>Priority</TableHeader>
                  </tr>
                </thead>
                <tbody>
                  {report.marketEntryPlan?.resourceEstimates?.map((row: any, i: number) => (
                    <tr key={i}>
                      <TableCell className="font-bold truncate max-w-[150px]">{row.activity}</TableCell>
                      <TableCell className="font-black text-ink-base">{row.cost}</TableCell>
                      <TableCell className="font-bold text-gray-400">{row.timeline}</TableCell>
                      <TableCell>
                        <span className={cn(
                          "px-2 py-0.5 rounded-sm text-[8px] font-bold uppercase",
                          row.priority === 'H' ? "bg-red-50 text-red-500" : "bg-gray-100 text-gray-400"
                        )}>{row.priority}</span>
                      </TableCell>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Risks & Mitigations */}
          <div className="bg-white border border-line-base p-8 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold uppercase tracking-wider mb-8 flex items-center gap-2">
              <AlertTriangle size={20} className="text-accent-base" />
              7.5 Risks & Mitigations
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <TableHeader>Risk</TableHeader>
                    <TableHeader>Impact</TableHeader>
                    <TableHeader>Mitigation</TableHeader>
                  </tr>
                </thead>
                <tbody>
                  {report.marketEntryPlan?.risksMitigations?.map((row: any, i: number) => (
                    <tr key={i}>
                      <TableCell className="font-bold text-red-500 truncate max-w-[150px]">{row.risk}</TableCell>
                      <TableCell className="text-center">
                         <span className={cn(
                           "w-3 h-3 rounded-full inline-block",
                           row.impact === 'High' ? 'bg-red-500' : row.impact === 'Med' ? 'bg-orange-500' : 'bg-green-500'
                         )} />
                      </TableCell>
                      <TableCell className="text-[12px] text-gray-500 font-medium leading-relaxed">{row.mitigation}</TableCell>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Key Conclusions */}
      <section className="bg-accent-base text-white p-16 rounded-2xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 p-16 opacity-10"><CheckCircle2 size={300} /></div>
        <div className="relative z-10 space-y-12 max-w-4xl">
           <div className="space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/60">GTM_Strategic_Verdict_2026</div>
              <h2 className="text-6xl font-black uppercase tracking-tighter leading-none">Key Conclusions</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
              {report.keyConclusions?.map((c: string, i: number) => (
                <div key={i} className="flex gap-6 items-start">
                   <div className="shrink-0 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-bold text-white">
                     {i + 1}
                   </div>
                   <p className="text-[18px] font-bold text-white leading-relaxed">
                     {c}
                   </p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* 9. Appendix */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-ink-base text-white rounded-xl flex items-center justify-center font-bold">9</div>
           <h2 className="text-2xl font-black uppercase tracking-tight text-ink-base">Appendix</h2>
        </div>
        
        <div className="bg-gray-50 p-10 rounded-2xl border border-line-base/50 space-y-8 shadow-inner">
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
              <BookOpen size={18} className="text-accent-base" />
              9.1 Sources & References
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {report.appendix?.sources?.map((s: string, i: number) => (
                <li key={i} className="flex gap-3 text-[11px] text-gray-500 font-medium p-3 bg-white rounded-xl border border-line-base/50">
                  <div className="w-1.5 h-1.5 bg-accent-base rounded-full mt-1 shrink-0" />
                  <LinkRenderer text={s} />
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8 border-t border-line-base/10 flex flex-col md:flex-row justify-between items-center gap-4 opacity-40">
             <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Security Clearance: Corporate_High</div>
             <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">© 2026 .lumen GTM Intelligence</div>
          </div>
        </div>
      </section>
    </div>
  );
}
