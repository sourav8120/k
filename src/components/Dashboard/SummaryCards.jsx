import React from 'react';
import { FaWallet, FaArrowUp, FaArrowDown } from 'react-icons/fa';

const SummaryCards = ({ balance, income, expenses }) => {
  const cards = [
    {
      title: 'Total Balance',
      value: `$${balance.toLocaleString()}`,
      icon: FaWallet,
      color: 'text-primary-600',
      bgColor: 'bg-primary-50 dark:bg-primary-900/20'
    },
    {
      title: 'Income',
      value: `$${income.toLocaleString()}`,
      icon: FaArrowUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Expenses',
      value: `$${expenses.toLocaleString()}`,
      icon: FaArrowDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, idx) => (
        <div key={idx} className="card p-6 animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{card.title}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{card.value}</p>
            </div>
            <div className={`${card.bgColor} p-3 rounded-full`}>
              <card.icon className={`${card.color} text-2xl`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;