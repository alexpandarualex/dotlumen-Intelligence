import React from 'react';
import { 
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
  PieChart,
  Pie
} from 'recharts';

const COLORS = ['#141414', '#EE4444', '#444444', '#888888', '#CCCCCC'];

export function CompetitorMetricsChart({ data }: { data: any[] }) {
  if (!data || data.length === 0) return null;
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
          <XAxis 
            dataKey="subject" 
            axisLine={false} 
            tickLine={false}
            tick={{ fill: '#666', fontSize: 11 }}
          />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 11 }} />
          <Tooltip 
            cursor={{ fill: '#F5F5F3' }}
            contentStyle={{ borderRadius: '8px', border: '1px solid #E5E5E5', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
          />
          <Legend iconType="circle" />
          <Bar name=".lumen" dataKey="DotLumen" fill="#141414" radius={[4, 4, 0, 0]} />
          <Bar name="Comp. Avg" dataKey="CompetitorAvg" fill="#EE4444" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MarketSharePieChart({ data }: { data: any[] }) {
  if (!data || data.length === 0) return null;
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            nameKey="name"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" align="center" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DemographicsBarChart({ data }: { data: any[] }) {
  if (!data || data.length === 0) return null;
  
  const chartData = data.map(item => ({
    name: item.segment,
    value: parseFloat(item.value.replace(/[^0-9.]/g, '')),
    displayValue: item.value,
    rate: item.rate
  }));

  return (
    <div className="w-full h-[300px] mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 40 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f3f4f6" />
          <XAxis type="number" hide />
          <YAxis 
            dataKey="name" 
            type="category" 
            tick={{ fill: '#141414', fontSize: 11, fontWeight: 500 }}
            width={100}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            cursor={{ fill: '#f9fafb' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-white p-4 rounded-lg shadow-xl border border-gray-100">
                    <div className="text-[10px] text-gray-400 uppercase font-bold mb-1">{data.name}</div>
                    <div className="text-xl font-bold text-ink-base">{data.displayValue}</div>
                    <div className="text-[11px] text-gray-500 mt-1">{data.rate} of population</div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]} fill="#141414">
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#141414' : '#EE4444'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function GTMTimelineChart({ phases }: { phases: any[] }) {
  if (!phases || phases.length === 0) return null;

  return (
    <div className="w-full h-[150px] flex items-center justify-between px-10 relative">
      <div className="absolute top-1/2 left-20 right-20 h-0.5 bg-gray-100 -translate-y-1/2" />
      {phases.map((phase, i) => (
        <div key={i} className="relative z-10 flex flex-col items-center gap-4">
           <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm ${i === 0 ? 'bg-accent-base text-white' : 'bg-white border border-gray-200 text-ink-base'}`}>
              {i + 1}
           </div>
           <div className="absolute top-14 text-center w-32">
              <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">{phase.timeline || `Phase ${i+1}`}</div>
              <div className="text-[12px] font-bold text-ink-base leading-tight uppercase">{phase.title}</div>
           </div>
        </div>
      ))}
    </div>
  );
}
