
import React from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  isPositive?: boolean;
  statusColor?: string;
  icon?: React.ReactElement;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, isPositive, statusColor, icon }) => {
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';

  return (
    <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg backdrop-blur-sm border border-gray-700/50">
      <div className="flex items-center justify-between">
         <h4 className="text-sm text-gray-400 font-medium">{title}</h4>
         {icon && <div className="text-gray-500">{React.cloneElement(icon, { className: 'w-6 h-6' })}</div>}
      </div>
      <div className="mt-2 flex items-baseline">
        <p className={`text-2xl font-semibold text-white ${statusColor}`}>
          {value}
        </p>
        {change && (
          <p className={`ml-2 text-sm font-semibold ${changeColor}`}>
            {change}
          </p>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
