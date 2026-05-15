import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import useFinanceStore from './store/useFinanceStore';
import { calculateSummary, getMonthlyData, getSpendingByCategory, getInsights } from './utils/calculations';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import SummaryCards from './components/Dashboard/SummaryCards';
import BalanceTrendChart from './components/Dashboard/BalanceTrendChart';
import SpendingBreakdownChart from './components/Dashboard/SpendingBreakdownChart';
import TransactionList from './components/Transactions/TransactionList';
import TransactionFilters from './components/Transactions/TransactionFilters';
import TransactionForm from './components/Transactions/TransactionForm';
import InsightsPanel from './components/Insights/InsightsPanel';

function App() {
  const { 
    transactions, 
    role, 
    filters, 
    setRole, 
    setFilters, 
    addTransaction, 
    updateTransaction, 
    deleteTransaction 
  } = useFinanceStore();
  
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true' || false;
  });
  
  // Apply dark mode class to HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);
  
  const summary = calculateSummary(transactions);
  const monthlyData = getMonthlyData(transactions);
  const spendingData = getSpendingByCategory(transactions);
  const insights = getInsights(transactions);
  
  // Filter and sort transactions
  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
                          t.category.toLowerCase().includes(filters.search.toLowerCase());
    const matchesType = filters.type === 'all' || t.type === filters.type;
    const matchesCategory = filters.category === 'all' || t.category === filters.category;
    return matchesSearch && matchesType && matchesCategory;
  }).sort((a, b) => {
    const order = filters.sortOrder === 'asc' ? 1 : -1;
    if (filters.sortBy === 'date') {
      return order * (new Date(a.date) - new Date(b.date));
    } else {
      return order * (a.amount - b.amount);
    }
  });
  
  const handleAddTransaction = (data) => {
    addTransaction(data);
    toast.success('Transaction added successfully!');
    setShowForm(false);
  };
  
  const handleUpdateTransaction = (data) => {
    updateTransaction(editingTransaction.id, data);
    toast.success('Transaction updated successfully!');
    setEditingTransaction(null);
    setShowForm(false);
  };
  
  const handleDeleteTransaction = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
      toast.success('Transaction deleted successfully!');
    }
  };
  
  const handleRoleChange = (newRole) => {
    setRole(newRole);
    toast.success(`Switched to ${newRole} mode`);
  };
  
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    toast.success(`${!darkMode ? 'Dark' : 'Light'} mode activated`);
  };
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: darkMode ? '#1f2937' : '#fff',
            color: darkMode ? '#fff' : '#1f2937',
          },
        }}
      />
      
      <Header 
        role={role}
        onRoleChange={handleRoleChange}
        transactions={filteredTransactions}
        darkMode={darkMode}
        onDarkModeToggle={toggleDarkMode}
      />
      
      <div className="flex">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        
        <main className="flex-1 lg:ml-64 transition-all duration-200">
          <div className="container mx-auto px-4 py-8">
            {activeSection === 'dashboard' && (
              <div className="space-y-8 animate-fade-in">
                {/* Summary Cards */}
                <SummaryCards 
                  balance={summary.balance} 
                  income={summary.income} 
                  expenses={summary.expenses} 
                />
                
                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <BalanceTrendChart data={monthlyData} />
                  <SpendingBreakdownChart data={spendingData} />
                </div>
                
                {/* Insights */}
                <InsightsPanel insights={insights} />
              </div>
            )}
            
            {activeSection === 'transactions' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Transactions</h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                      Manage and track all your financial activities
                    </p>
                  </div>
                  {role === 'admin' && (
                    <button 
                      onClick={() => { 
                        setEditingTransaction(null); 
                        setShowForm(true); 
                      }} 
                      className="btn-primary flex items-center gap-2"
                    >
                      <i className="fas fa-plus"></i> Add Transaction
                    </button>
                  )}
                </div>
                
                <TransactionFilters filters={filters} onFilterChange={setFilters} />
                
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                  <div className="mb-4 flex justify-between items-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Showing {filteredTransactions.length} of {transactions.length} transactions
                    </p>
                  </div>
                  
                  <TransactionList
                    transactions={filteredTransactions}
                    role={role}
                    onAdd={() => { setEditingTransaction(null); setShowForm(true); }}
                    onEdit={(transaction) => { setEditingTransaction(transaction); setShowForm(true); }}
                    onDelete={handleDeleteTransaction}
                  />
                </div>
              </div>
            )}
            
            {activeSection === 'insights' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Financial Insights</h2>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Deep dive into your spending patterns and financial health
                  </p>
                </div>
                
                <InsightsPanel insights={insights} />
                
                {/* Additional Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="card p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Top Spending Categories
                    </h3>
                    <div className="space-y-3">
                      {spendingData.slice(0, 5).map((category, idx) => (
                        <div key={idx} className="flex justify-between items-center">
                          <span className="text-gray-700 dark:text-gray-300">{category.name}</span>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            ${category.value.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="card p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Quick Stats
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700 dark:text-gray-300">Total Transactions</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {transactions.length}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700 dark:text-gray-300">Income Transactions</span>
                        <span className="font-semibold text-green-600">
                          {transactions.filter(t => t.type === 'income').length}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700 dark:text-gray-300">Expense Transactions</span>
                        <span className="font-semibold text-red-600">
                          {transactions.filter(t => t.type === 'expense').length}
                        </span>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-gray-700">
                        <span className="text-gray-700 dark:text-gray-300">Savings Rate</span>
                        <span className="font-semibold text-primary-600">
                          {summary.income > 0 
                            ? ((summary.balance / summary.income) * 100).toFixed(1)
                            : 0}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeSection === 'analytics' && (
              <div className="animate-fade-in">
                <div className="card p-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Advanced Analytics
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Coming soon! More advanced analytics features will be available in the next update.
                  </p>
                </div>
              </div>
            )}
            
            {activeSection === 'settings' && (
              <div className="animate-fade-in">
                <div className="card p-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Settings
                  </h2>
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Dark Mode</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Toggle dark/light theme
                        </p>
                      </div>
                      <button
                        onClick={toggleDarkMode}
                        className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg"
                      >
                        {darkMode ? 'Switch to Light' : 'Switch to Dark'}
                      </button>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Current Role</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          You are in {role} mode
                        </p>
                      </div>
                      <select
                        value={role}
                        onChange={(e) => handleRoleChange(e.target.value)}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                      >
                        <option value="viewer">Viewer</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
      
      {/* Transaction Form Modal */}
      {showForm && (
        <TransactionForm
          transaction={editingTransaction}
          onSubmit={editingTransaction ? handleUpdateTransaction : handleAddTransaction}
          onClose={() => { 
            setShowForm(false); 
            setEditingTransaction(null); 
          }}
        />
      )}
    </div>
  );
}

export default App;