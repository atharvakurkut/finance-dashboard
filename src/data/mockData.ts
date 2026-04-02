import { Transaction } from '../types';

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: '2024-03-15',
    amount: 7500,
    category: 'salary',
    type: 'income',
    description: 'Monthly salary payment'
  },
  {
    id: '2',
    date: '2024-03-14',
    amount: 280,
    category: 'food',
    type: 'expense',
    description: 'Whole Foods grocery shopping'
  },
  {
    id: '3',
    date: '2024-03-13',
    amount: 65,
    category: 'transport',
    type: 'expense',
    description: 'Uber to downtown meeting'
  },
  {
    id: '4',
    date: '2024-03-12',
    amount: 450,
    category: 'entertainment',
    type: 'expense',
    description: 'Concert tickets + dinner'
  },
  {
    id: '5',
    date: '2024-03-11',
    amount: 2200,
    category: 'investment',
    type: 'income',
    description: 'Stock market gains'
  },
  {
    id: '6',
    date: '2024-03-10',
    amount: 680,
    category: 'shopping',
    type: 'expense',
    description: 'Nike running shoes + workout gear'
  },
  {
    id: '7',
    date: '2024-03-09',
    amount: 120,
    category: 'bills',
    type: 'expense',
    description: 'Netflix + Spotify subscriptions'
  },
  {
    id: '8',
    date: '2024-03-08',
    amount: 185,
    category: 'food',
    type: 'expense',
    description: 'Date night at Italian restaurant'
  },
  {
    id: '9',
    date: '2024-03-07',
    amount: 2200,
    category: 'bills',
    type: 'expense',
    description: 'Monthly rent payment'
  },
  {
    id: '10',
    date: '2024-03-06',
    amount: 85,
    category: 'transport',
    type: 'expense',
    description: 'Gas + car maintenance'
  },
  {
    id: '11',
    date: '2024-03-05',
    amount: 320,
    category: 'entertainment',
    type: 'expense',
    description: 'NBA game tickets'
  },
  {
    id: '12',
    date: '2024-03-04',
    amount: 245,
    category: 'shopping',
    type: 'expense',
    description: 'Amazon tech gadgets'
  },
  {
    id: '13',
    date: '2024-03-03',
    amount: 1800,
    category: 'investment',
    type: 'income',
    description: 'Cryptocurrency profits'
  },
  {
    id: '14',
    date: '2024-03-02',
    amount: 156,
    category: 'food',
    type: 'expense',
    description: 'Costco bulk shopping'
  },
  {
    id: '15',
    date: '2024-03-01',
    amount: 7500,
    category: 'salary',
    type: 'income',
    description: 'Monthly salary payment'
  },
  {
    id: '16',
    date: '2024-02-28',
    amount: 95,
    category: 'food',
    type: 'expense',
    description: 'Starbucks coffee for the week'
  },
  {
    id: '17',
    date: '2024-02-27',
    amount: 1200,
    category: 'investment',
    type: 'income',
    description: 'Dividend payments'
  },
  {
    id: '18',
    date: '2024-02-26',
    amount: 380,
    category: 'shopping',
    type: 'expense',
    description: 'Winter coat and accessories'
  },
  {
    id: '19',
    date: '2024-02-25',
    amount: 220,
    category: 'entertainment',
    type: 'expense',
    description: 'Weekend getaway booking'
  },
  {
    id: '20',
    date: '2024-02-24',
    amount: 67,
    category: 'transport',
    type: 'expense',
    description: 'Lyft rides to airport'
  }
];

export const categories = [
  'food',
  'transport',
  'entertainment',
  'shopping',
  'bills',
  'salary',
  'investment'
];
