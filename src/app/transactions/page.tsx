'use client';

import { AddTransactionDialog } from '@/app/transactions/components/dialogs/add-transaction-dialog';
import { TransactionList } from '@/app/transactions/components/transaction-list';
import { mockTransactions } from '@/lib/mock-data';
import type { Transaction } from '@/types/transaction';
import { useState } from 'react';

export default function HomePage() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(mockTransactions);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleAddTransaction = (transaction: Transaction) => {
    setTransactions((prev) => [...prev, transaction]);
    setIsAddDialogOpen(false);
  };

  return (
    <div className="bg-background min-h-screen">
      <header className="bg-primary text-primary-foreground px-4 py-6">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold text-balance">Personal Audit</h1>
          <p className="text-primary-foreground/80 mt-2">
            Track and manage your financial transactions
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <TransactionList
          transactions={transactions}
          onAdd={() => setIsAddDialogOpen(true)}
          onEdit={() => {}}
          onDelete={() => {}}
        />
      </main>

      <AddTransactionDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAdd={handleAddTransaction}
      />
    </div>
  );
}
