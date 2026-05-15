import React from 'react';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { format } from 'date-fns';

const TransactionList = ({ transactions, role, onEdit, onDelete, onAdd }) => {
  const getCategoryColor = (category) => {
    const colors = {
      Food: 'bg-orange-100 text-orange-700',
      Entertainment: 'bg-purple-100 text-purple-700',
      Rent: 'bg-blue-100 text-blue-700',
      Shopping: 'bg-pink-100 text-pink-700',
      Transport: 'bg-green-100 text-green-700',
      Utilities: 'bg-yellow-100 text-yellow-700',
      Salary: 'bg-emerald-100 text-emerald-700',
      Freelance: 'bg-indigo-100 text-indigo-700',
      Bonus: 'bg-amber-100 text-amber-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  if (transactions.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="text-gray-500 dark:text-gray-400">No transactions found</p>
        {role === 'admin' && (
          <button onClick={onAdd} className="btn-primary mt-4 inline-flex items-center gap-2">
            <FaPlus /> Add Transaction
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <div key={transaction.id} className="card p-4 hover:shadow-md transition-all animate-slide-up">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(transaction.category)}`}>
                  {transaction.category}
                </span>
                <span className={`text-sm font-semibold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.type === 'income' ? '+' : '-'} ${transaction.amount.toLocaleString()}
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{transaction.description}</p>
              <p className="text-gray-400 text-xs mt-1">{format(new Date(transaction.date), 'MMM dd, yyyy')}</p>
            </div>
            
            {role === 'admin' && (
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(transaction)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => onDelete(transaction.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <FaTrash />
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;