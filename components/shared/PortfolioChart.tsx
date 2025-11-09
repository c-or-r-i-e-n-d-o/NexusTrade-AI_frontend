
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTranslations } from '../../lib/i18n';

const data = [
  { name: 'Jan', value: 30000 },
  { name: 'Feb', value: 32000 },
  { name: 'Mar', value: 28000 },
  { name: 'Apr', value: 35000 },
  { name: 'May', value: 38000 },
  { name: 'Jun', value: 42000 },
  { name: 'Jul', value: 41000 },
  { name: 'Aug', value: 45830 },
];

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  const t = useTranslations();
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900/80 p-2 border border-gray-700 rounded-md shadow-lg">
        <p className="label text-white">{`${label}`}</p>
        <p className="intro text-indigo-400">{`${t('dashboard.metrics.portfolioValue')} : $${payload[0].value.toLocaleString()}`}</p>
      </div>
    );
  }

  return null;
};


const PortfolioChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0,
        }}
      >
        <defs>
          <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
        <XAxis dataKey="name" stroke="#A0AEC0" />
        <YAxis stroke="#A0AEC0" tickFormatter={(value) => `$${Number(value) / 1000}k`} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="value" stroke="#8884d8" fillOpacity={1} fill="url(#colorUv)" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default PortfolioChart;
