import React from 'react';

const StatCard = ({ title, value, subtitle, change, changeType, icon: Icon, color }) => {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
          <p className={`text-xs mt-2 font-medium ${
            changeType === 'positive' ? 'text-green-600' : 
            changeType === 'warning' ? 'text-orange-600' : 'text-gray-600'
          }`}>
            {change}
          </p>
        </div>
        <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center shadow-lg`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;

