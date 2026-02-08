
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Message } from '../types';

interface TokenChartProps {
  messages: Message[];
}

const TokenChart: React.FC<TokenChartProps> = ({ messages }) => {
  const data = [
    { name: 'User Tokens', value: messages.filter(m => m.role === 'user').reduce((acc, m) => acc + (m.content.length / 4), 0) },
    { name: 'Assistant Tokens', value: messages.filter(m => m.role === 'assistant').reduce((acc, m) => acc + (m.content.length / 4), 0) },
  ];

  const COLORS = ['#3b82f6', '#10b981'];

  return (
    <div className="w-full h-48 bg-[#161b22] border border-[#30363d] rounded-lg p-2 mt-4">
      <h3 className="text-[10px] font-bold text-[#8b949e] uppercase text-center mb-1">Estimated Token Split</h3>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={30}
            outerRadius={50}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: '#0d1117', border: '1px solid #30363d', fontSize: '10px' }}
            itemStyle={{ color: '#c9d1d9' }}
          />
          <Legend wrapperStyle={{ fontSize: '10px' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TokenChart;
