import React from 'react';
import { FaChartLine, FaTag, FaCalendarAlt, FaDollarSign } from 'react-icons/fa';

const InsightsPanel = ({ insights }) => {
  const insightsData = [
    {
      icon: FaTag,
      title: 'Highest Spending Category',
      value: insights.highestCategory,
      subtitle: `$${insights.highestAmount.toLocaleString()}`,
      color: 'text-red-600'
    },
    {
      icon: FaCalendarAlt,
      title: 'Monthly Comparison',
      value: `${insights.monthlyComparison.change > 0 ? '+' : ''}${insights.monthlyComparison.change}%`,
      subtitle: `vs last month ($${insights.monthlyComparison.last.toLocaleString()})`,
      color: insights.monthlyComparison.change > 0 ? 'text-red-600' : 'text-green-600'
    },
    {
      icon: FaDollarSign,
      title: 'Average Expense',
      value: `$${insights.averageExpense}`,
      subtitle: 'per transaction',
      color: 'text-blue-600'
    }
  ];

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-4">
        <FaChartLine className="text-primary-600 text-xl" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Financial Insights</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insightsData.map((item, idx) => (
          <div key={idx} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <item.icon className={item.color} />
              <p className="text-sm text-gray-600 dark:text-gray-400">{item.title}</p>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{item.value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.subtitle}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          💡 {insights.monthlyComparison.change > 0 
            ? `Your spending increased by ${insights.monthlyComparison.change}% this month. Consider reviewing your ${insights.highestCategory.toLowerCase()} expenses.`
            : `Great job! Your spending decreased by ${Math.abs(insights.monthlyComparison.change)}% this month. Keep it up!`}
        </p>
      </div>
    </div>
  );
};

export default InsightsPanel;