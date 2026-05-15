export const exportToCSV = (transactions) => {
  if (!transactions || transactions.length === 0) {
    alert('No data to export');
    return false;
  }

  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount (USD)'];
  
  const csvData = transactions.map(transaction => [
    transaction.date,
    `"${transaction.description}"`, 
    transaction.category,
    transaction.type.toUpperCase(),
    transaction.amount.toFixed(2)
  ]);

  const csvContent = [headers, ...csvData]
    .map(row => row.join(','))
    .join('\n');

  const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
  
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const timestamp = new Date().toISOString().split('T')[0];
  
  link.href = url;
  link.setAttribute('download', `finance_transactions_${timestamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  return true;
};

export const exportToJSON = (transactions) => {
  if (!transactions || transactions.length === 0) {
    alert('No data to export');
    return false;
  }

  const dataStr = JSON.stringify(transactions, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const timestamp = new Date().toISOString().split('T')[0];
  
  link.href = url;
  link.setAttribute('download', `finance_transactions_${timestamp}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  return true;
};

export const exportSummaryReport = (summary, insights, transactions) => {
  const reportData = {
    generatedAt: new Date().toISOString(),
    summary: {
      totalBalance: summary.balance,
      totalIncome: summary.income,
      totalExpenses: summary.expenses,
      transactionCount: transactions.length
    },
    insights: insights,
    topTransactions: transactions.slice(0, 5)
  };
  
  const dataStr = JSON.stringify(reportData, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const timestamp = new Date().toISOString().split('T')[0];
  
  link.href = url;
  link.setAttribute('download', `finance_report_${timestamp}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  return true;
};