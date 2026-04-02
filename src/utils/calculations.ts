import { Transaction, Insight, ChartData } from '../types';

export const calculateTotalBalance = (transactions: Transaction[]): number => {
  return transactions.reduce((balance, transaction) => {
    return transaction.type === 'income' 
      ? balance + transaction.amount 
      : balance - transaction.amount;
  }, 0);
};

export const calculateTotalIncome = (transactions: Transaction[]): number => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((total, t) => total + t.amount, 0);
};

export const calculateTotalExpenses = (transactions: Transaction[]): number => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((total, t) => total + t.amount, 0);
};

export const getSpendingByCategory = (transactions: Transaction[]): Record<string, number> => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);
};

export const getHighestSpendingCategory = (transactions: Transaction[]): { category: string; amount: number } => {
  const spendingByCategory = getSpendingByCategory(transactions);
  const entries = Object.entries(spendingByCategory);
  
  if (entries.length === 0) return { category: 'N/A', amount: 0 };
  
  return entries.reduce((max, [category, amount]) => 
    amount > max.amount ? { category, amount } : max
  , { category: '', amount: 0 });
};

export const getMonthlyComparison = (transactions: Transaction[]): { current: number; previous: number; percentage: number } => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const previousYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const currentMonthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  const previousMonthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === previousMonth && date.getFullYear() === previousYear;
  });

  const currentExpenses = calculateTotalExpenses(currentMonthTransactions);
  const previousExpenses = calculateTotalExpenses(previousMonthTransactions);

  const percentage = previousExpenses === 0 
    ? 0 
    : ((currentExpenses - previousExpenses) / previousExpenses) * 100;

  return {
    current: currentExpenses,
    previous: previousExpenses,
    percentage
  };
};

export const getInsights = (transactions: Transaction[]): Insight[] => {
  const highestCategory = getHighestSpendingCategory(transactions);
  const monthlyComparison = getMonthlyComparison(transactions);
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

  return [
    {
      title: 'Highest Spending Category',
      value: `${highestCategory.category} ($${highestCategory.amount.toFixed(2)})`,
      type: 'text'
    },
    {
      title: 'Monthly Change',
      value: `${monthlyComparison.percentage > 0 ? '+' : ''}${monthlyComparison.percentage.toFixed(1)}%`,
      type: 'percentage'
    },
    {
      title: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      type: 'percentage'
    },
    {
      title: 'Average Daily Spending',
      value: totalExpenses / 30,
      type: 'currency'
    }
  ];
};

export const getBalanceChartData = (transactions: Transaction[]): ChartData => {
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const labels: string[] = [];
  const data: number[] = [];
  let runningBalance = 0;

  sortedTransactions.forEach(transaction => {
    const date = new Date(transaction.date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
    
    if (transaction.type === 'income') {
      runningBalance += transaction.amount;
    } else {
      runningBalance -= transaction.amount;
    }
    
    labels.push(date);
    data.push(runningBalance);
  });

  return {
    labels,
    datasets: [{
      label: 'Balance Over Time',
      data,
      borderColor: '#667eea',
      backgroundColor: ['rgba(102, 126, 234, 0.1)'],
      borderWidth: 2
    }]
  };
};

export const getCategoryChartData = (transactions: Transaction[]): ChartData => {
  const spendingByCategory = getSpendingByCategory(transactions);
  const labels = Object.keys(spendingByCategory);
  const data = Object.values(spendingByCategory);

  const colors = [
    '#ef4444',
    '#f59e0b', 
    '#10b981',
    '#3b82f6',
    '#8b5cf6',
    '#ec4899',
    '#6b7280'
  ];

  return {
    labels,
    datasets: [{
      label: 'Spending by Category',
      data,
      backgroundColor: colors.slice(0, labels.length),
      borderWidth: 0
    }]
  };
};
