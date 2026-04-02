import React from 'react';
import { Transaction, UserRole, FilterState } from '../types';
import './TransactionsList.css';

interface TransactionsListProps {
  transactions: Transaction[];
  userRole: UserRole;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onEditTransaction: (transaction: Transaction) => void;
  onDeleteTransaction: (id: string) => void;
}

const TransactionsList: React.FC<TransactionsListProps> = ({
  transactions,
  userRole,
  filters,
  onFiltersChange,
  onEditTransaction,
  onDeleteTransaction
}) => {
  const categories = Array.from(new Set(transactions.map(t => t.category)));

  const filteredTransactions = transactions
    .filter(transaction => {
      const matchesSearch = transaction.description.toLowerCase().includes(filters.search.toLowerCase()) ||
                          transaction.category.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCategory = !filters.category || transaction.category === filters.category;
      const matchesType = !filters.type || transaction.type === filters.type;
      
      return matchesSearch && matchesCategory && matchesType;
    })
    .sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      
      switch (filters.sortBy) {
        case 'date-desc':
          return dateB - dateA;
        case 'date-asc':
          return dateA - dateB;
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        default:
          return dateB - dateA;
      }
    });

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryClass = (category: string): string => {
    return `category-${category.toLowerCase()}`;
  };

  if (transactions.length === 0) {
    return (
      <div className="transactions-section">
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <div className="empty-state-text">No transactions yet</div>
          <div className="empty-state-subtext">
            {userRole === 'admin' ? 'Add your first transaction to get started' : 'Transactions will appear here once added'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="transactions-section">
      <div className="section-header">
        <h2 className="section-title">Transactions</h2>
        <div className="filters">
          <input
            type="text"
            placeholder="Search transactions..."
            className="filter-input"
            value={filters.search}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
          />
          <select
            className="filter-select"
            value={filters.category}
            onChange={(e) => onFiltersChange({ ...filters, category: e.target.value })}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
          <select
            className="filter-select"
            value={filters.type}
            onChange={(e) => onFiltersChange({ ...filters, type: e.target.value })}
          >
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            className="filter-select"
            value={filters.sortBy}
            onChange={(e) => onFiltersChange({ ...filters, sortBy: e.target.value })}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Highest Amount</option>
            <option value="amount-asc">Lowest Amount</option>
          </select>
        </div>
      </div>

      <div className="transactions-table">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              {userRole === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={userRole === 'admin' ? 6 : 5}>
                  <div className="empty-state">
                    <div className="empty-state-text">No transactions match your filters</div>
                  </div>
                </td>
              </tr>
            ) : (
              filteredTransactions.map(transaction => (
                <tr key={transaction.id}>
                  <td>{formatDate(transaction.date)}</td>
                  <td>{transaction.description}</td>
                  <td>
                    <span className={`category-badge ${getCategoryClass(transaction.category)}`}>
                      {transaction.category}
                    </span>
                  </td>
                  <td>
                    <span className={`type-badge ${transaction.type}`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className={`amount ${transaction.type}`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </td>
                  {userRole === 'admin' && (
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-secondary"
                          onClick={() => onEditTransaction(transaction)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={() => onDeleteTransaction(transaction.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsList;
