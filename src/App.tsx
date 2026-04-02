import React, { useState, useEffect } from 'react';
import { Transaction, UserRole, FilterState, SummaryCard } from './types';
import { mockTransactions } from './data/mockData';
import {
  calculateTotalBalance,
  calculateTotalIncome,
  calculateTotalExpenses,
  getInsights,
  getBalanceChartData,
  getCategoryChartData
} from './utils/calculations';
import SummaryCards from './components/SummaryCards';
import Charts from './components/Charts';
import TransactionsList from './components/TransactionsList';
import Insights from './components/Insights';
import TransactionModal from './components/TransactionModal';
import './index.css';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [userRole, setUserRole] = useState<UserRole>('viewer');
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    type: '',
    sortBy: 'date-desc'
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Force load mock data immediately
    setTransactions(mockTransactions);
    
    const savedRole = localStorage.getItem('userRole');
    const savedDarkMode = localStorage.getItem('darkMode');

    if (savedRole) {
      setUserRole(savedRole as UserRole);
    }

    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('userRole', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const totalBalance = calculateTotalBalance(transactions);
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);

  const summaryCards: SummaryCard[] = [
    {
      title: 'Total Balance',
      value: totalBalance,
      icon: '💰',
      iconClass: 'balance-icon'
    },
    {
      title: 'Total Income',
      value: totalIncome,
      icon: '📈',
      iconClass: 'income-icon'
    },
    {
      title: 'Total Expenses',
      value: totalExpenses,
      icon: '📉',
      iconClass: 'expense-icon'
    }
  ];

  const insights = getInsights(transactions);
  const balanceChartData = getBalanceChartData(transactions);
  const categoryChartData = getCategoryChartData(transactions);

  const handleAddTransaction = (transactionData: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: Date.now().toString()
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleUpdateTransaction = (transactionData: Omit<Transaction, 'id'>) => {
    if (!editingTransaction) return;

    setTransactions(prev => prev.map(t => 
      t.id === editingTransaction.id 
        ? { ...transactionData, id: editingTransaction.id }
        : t
    ));
    setEditingTransaction(null);
  };

  const handleDeleteTransaction = (id: string) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(transactions, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `transactions-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <header className="header">
        <div className="container">
          <div className="header-content">
            <h1>Finance Dashboard</h1>
            <div className="header-controls">
              <div className="role-selector">
                <label htmlFor="role">Role:</label>
                <select
                  id="role"
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value as UserRole)}
                >
                  <option value="viewer">Viewer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <button
                className="btn btn-secondary"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleExportData}
              >
                📥 Export
              </button>
              {userRole === 'admin' && (
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setEditingTransaction(null);
                    setIsModalOpen(true);
                  }}
                >
                  + Add Transaction
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="dashboard">
        <div className="container">
          <SummaryCards cards={summaryCards} />
          
          <Charts 
            balanceData={balanceChartData}
            categoryData={categoryChartData}
          />

          <TransactionsList
            transactions={transactions}
            userRole={userRole}
            filters={filters}
            onFiltersChange={setFilters}
            onEditTransaction={handleEditTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />

          <Insights insights={insights} />
        </div>
      </main>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={editingTransaction ? handleUpdateTransaction : handleAddTransaction}
        editingTransaction={editingTransaction}
        userRole={userRole}
      />
    </div>
  );
};

export default App;
