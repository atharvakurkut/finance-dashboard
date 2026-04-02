export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
}

export interface SummaryCard {
  title: string;
  value: number;
  icon: string;
  iconClass: string;
}

export interface Insight {
  title: string;
  value: string | number;
  type: 'text' | 'currency' | 'percentage';
}

export type UserRole = 'viewer' | 'admin';

export interface FilterState {
  search: string;
  category: string;
  type: string;
  sortBy: string;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string[];
    borderColor?: string;
    borderWidth?: number;
  }[];
}
