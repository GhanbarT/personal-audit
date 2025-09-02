export type Category = 'Health' | 'Car' | 'Food' | 'Entertainment';

export interface Transaction {
  id: number;
  amount: number;
  title: string;
  category: Category;
  active: boolean;
}

export interface TransactionEventHandlers {
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

export const CATEGORIES: Category[] = [
  'Health',
  'Car',
  'Food',
  'Entertainment',
];
