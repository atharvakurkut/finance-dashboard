# Finance Dashboard

A comprehensive finance dashboard built with React, TypeScript, and Chart.js for tracking and understanding financial activity.

## Features

### Core Requirements
- **Dashboard Overview**: Summary cards showing Total Balance, Income, and Expenses
- **Data Visualizations**: Balance trend chart and spending breakdown pie chart
- **Transactions Management**: Full CRUD operations with filtering and sorting
- **Role-Based Access Control**: Viewer (read-only) and Admin (full access) roles
- **Financial Insights**: Automated analysis including highest spending category, monthly comparisons, and savings rate
- **State Management**: Efficient React state management with localStorage persistence

### Enhanced Features
- **Dark Mode**: Toggle between light and dark themes
- **Data Persistence**: All data saved to localStorage
- **Export Functionality**: Download transactions as JSON
- **Responsive Design**: Fully responsive across all screen sizes
- **Real-time Updates**: Instant UI updates on data changes

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Chart.js** - Data visualization
- **Vanilla CSS** - Styling (no CSS frameworks)
- **LocalStorage** - Data persistence

## Project Structure

```
src/
├── components/           # React components
│   ├── Charts.tsx      # Chart components (Line and Pie)
│   ├── Insights.tsx    # Financial insights section
│   ├── SummaryCards.tsx # Summary cards component
│   ├── TransactionModal.tsx # Add/Edit transaction modal
│   └── TransactionsList.tsx # Transactions table with filters
├── data/
│   └── mockData.ts     # Mock data and categories
├── types.ts            # TypeScript type definitions
├── utils/
│   └── calculations.ts # Financial calculation utilities
├── App.tsx            # Main application component
├── index.tsx          # Application entry point
└── index.css          # Global styles
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download the project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

```bash
npm start
```

The application will open in your default browser at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## Usage Guide

### Role-Based Access

1. **Viewer Role** (Default):
   - View all financial data
   - Use filters and sorting
   - Cannot add, edit, or delete transactions

2. **Admin Role**:
   - All Viewer permissions
   - Add new transactions
   - Edit existing transactions
   - Delete transactions
   - Access to export functionality

### Managing Transactions

**Adding a Transaction** (Admin only):
1. Switch to Admin role using the dropdown
2. Click "Add Transaction" button
3. Fill in the form with transaction details
4. Click "Add Transaction" to save

**Editing a Transaction** (Admin only):
1. Click the "Edit" button in the transactions table
2. Modify the transaction details
3. Click "Update Transaction" to save changes

**Deleting a Transaction** (Admin only):
1. Click the "Delete" button in the transactions table
2. Confirm the deletion in the popup

### Filtering and Sorting

The transactions table supports:
- **Search**: Filter by description or category
- **Category Filter**: Show transactions from specific categories
- **Type Filter**: Filter by income or expense
- **Sorting**: Sort by date (newest/oldest) or amount (highest/lowest)

### Data Export

Export your transaction data as JSON:
1. Click the "Export" button in the header
2. The file will download automatically with the format `transactions-YYYY-MM-DD.json`

## Features in Detail

### Summary Cards
- **Total Balance**: Current balance after all transactions
- **Total Income**: Sum of all income transactions
- **Total Expenses**: Sum of all expense transactions

### Charts
- **Balance Trend**: Line chart showing balance over time
- **Spending Breakdown**: Pie chart showing expenses by category

### Financial Insights
- **Highest Spending Category**: Category with most expenses
- **Monthly Change**: Percentage change in spending vs previous month
- **Savings Rate**: Percentage of income saved
- **Average Daily Spending**: Daily average of expenses

### Categories
The dashboard supports these transaction categories:
- Food
- Transport
- Entertainment
- Shopping
- Bills
- Salary
- Investment

## Design Principles

- **Clean Interface**: Minimal, intuitive design with clear visual hierarchy
- **Responsive**: Optimized for desktop, tablet, and mobile devices
- **Accessible**: Semantic HTML and keyboard navigation support
- **Performance**: Efficient rendering and state management
- **User Experience**: Smooth transitions and helpful feedback

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential improvements for future versions:
- Backend API integration
- Advanced filtering options
- Budget tracking and alerts
- Recurring transactions
- Multi-currency support
- Data import from CSV/Excel
- Advanced analytics and reporting
- Print-friendly reports

## Contributing

This project was built as a frontend development assessment. The codebase demonstrates:
- Component-based architecture
- Type safety with TypeScript
- State management patterns
- Responsive design principles
- Modern React practices

## License

This project is for assessment purposes only.
