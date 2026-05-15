import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../utils/mockData';

const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      role: 'admin', // 'admin' or 'viewer'
      filters: {
        search: '',
        type: 'all', // 'all', 'income', 'expense'
        category: 'all',
        sortBy: 'date', // 'date', 'amount'
        sortOrder: 'desc' // 'asc', 'desc'
      },
      
      // Actions
      setRole: (role) => set({ role }),
      
      setFilters: (filters) => set((state) => ({
        filters: { ...state.filters, ...filters }
      })),
      
      addTransaction: (transaction) => {
        const { role } = get();
        if (role !== 'admin') return;
        
        const newTransaction = {
          ...transaction,
          id: Date.now(),
          date: new Date().toISOString().split('T')[0]
        };
        set((state) => ({
          transactions: [newTransaction, ...state.transactions]
        }));
      },
      
      updateTransaction: (id, updatedData) => {
        const { role } = get();
        if (role !== 'admin') return;
        
        set((state) => ({
          transactions: state.transactions.map(t => 
            t.id === id ? { ...t, ...updatedData } : t
          )
        }));
      },
      
      deleteTransaction: (id) => {
        const { role } = get();
        if (role !== 'admin') return;
        
        set((state) => ({
          transactions: state.transactions.filter(t => t.id !== id)
        }));
      },
      
      resetToMockData: () => {
        const { role } = get();
        if (role !== 'admin') return;
        set({ transactions: mockTransactions });
      }
    }),
    {
      name: 'finance-dashboard-storage',
      getStorage: () => localStorage,
    }
  )
);

export default useFinanceStore;