import type { Transaction } from '@/types/transaction';

export const mockTransactions: Transaction[] = [
  {
    id: 1,
    amount: 250.0,
    title: 'Grocery Shopping',
    category: 'Food',
    active: true,
  },
  {
    id: 2,
    amount: 85.5,
    title: 'Gas Station',
    category: 'Car',
    active: true,
  },
  {
    id: 3,
    amount: 120.0,
    title: 'Doctor Visit',
    category: 'Health',
    active: false,
  },
  {
    id: 4,
    amount: 45.99,
    title: 'Movie Tickets',
    category: 'Entertainment',
    active: true,
  },
  {
    id: 5,
    amount: 180.0,
    title: 'Car Maintenance',
    category: 'Car',
    active: true,
  },
];

let nextId = mockTransactions.length + 1;

export const getNextId = (): number => {
  return nextId++;
};
