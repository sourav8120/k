export const calculateSummary = (transactions) => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const balance = income - expenses;
  
  return { income, expenses, balance };
};

export const getSpendingByCategory = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const categoryMap = {};
  
  expenses.forEach(t => {
    if (!categoryMap[t.category]) {
      categoryMap[t.category] = 0;
    }
    categoryMap[t.category] += t.amount;
  });
  
  return Object.entries(categoryMap).map(([name, value]) => ({ name, value }));
};

export const getMonthlyData = (transactions) => {
  const monthlyMap = {};
  
  transactions.forEach(t => {
    const month = t.date.substring(0, 7); // YYYY-MM
    if (!monthlyMap[month]) {
      monthlyMap[month] = { income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      monthlyMap[month].income += t.amount;
    } else {
      monthlyMap[month].expense += t.amount;
    }
  });
  
  return Object.entries(monthlyMap)
    .map(([month, data]) => ({
      month,
      ...data,
      balance: data.income - data.expense
    }))
    .sort((a, b) => a.month.localeCompare(b.month));
};

export const getInsights = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const categorySpending = getSpendingByCategory(transactions);
  const highestCategory = categorySpending.length > 0 
    ? categorySpending.reduce((max, curr) => curr.value > max.value ? curr : max)
    : { name: 'None', value: 0 };
  
  const currentMonth = new Date().toISOString().substring(0, 7);
  const lastMonth = new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().substring(0, 7);
  
  const currentMonthExpenses = expenses
    .filter(t => t.date.startsWith(currentMonth))
    .reduce((sum, t) => sum + t.amount, 0);
  
  const lastMonthExpenses = expenses
    .filter(t => t.date.startsWith(lastMonth))
    .reduce((sum, t) => sum + t.amount, 0);
  
  const monthChange = lastMonthExpenses > 0 
    ? ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses * 100).toFixed(1)
    : 0;
  
  return {
    highestCategory: highestCategory.name,
    highestAmount: highestCategory.value,
    monthlyComparison: {
      current: currentMonthExpenses,
      last: lastMonthExpenses,
      change: monthChange
    },
    averageExpense: expenses.length > 0 
      ? (expenses.reduce((sum, t) => sum + t.amount, 0) / expenses.length).toFixed(2)
      : 0
  };
};