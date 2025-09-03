'use client';

import { AddTransactionDialog } from '@/app/[locale]/transactions/components/dialogs/add-transaction-dialog';
import { DeleteTransactionDialog } from '@/app/[locale]/transactions/components/dialogs/delete-transaction-dialog';
import { EditTransactionDialog } from '@/app/[locale]/transactions/components/dialogs/edit-transaction-dialog';
import { TransactionList } from '@/app/[locale]/transactions/components/transaction-list';
import { mockTransactions } from '@/lib/mock-data';
import type { Transaction } from '@/types/transaction';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function TransactionsPage() {
  // TODO: use 'getTranslations' for server component
  const t = useTranslations('transactions');

  // TODO: replace mock data with and local api route call
  const [transactions, setTransactions] =
    useState<Transaction[]>(mockTransactions);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  // TODO: use nuqs (QueryState) for get editing transaction id and get transaction from transactions
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);
  // TODO: use nuqs (QueryState) for get deleting transaction id and remove transaction from transactions
  const [deletingTransaction, setDeletingTransaction] =
    useState<Transaction | null>(null);

  const handleAddTransaction = (transaction: Transaction) => {
    setTransactions((prev) => [...prev, transaction]);
    setIsAddDialogOpen(false);
  };
  const handleEditTransaction = (updatedTransaction: Transaction) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === updatedTransaction.id ? updatedTransaction : t,
      ),
    );
    setEditingTransaction(null);
  };

  const handleDeleteTransaction = (id: number) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    setDeletingTransaction(null);
  };

  return (
    <div className="bg-background min-h-screen">
      <header className="bg-primary text-primary-foreground px-4 py-6">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold text-balance">{t('title')}</h1>
          <p className="text-primary-foreground/80 mt-2">{t('subtitle')}</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <TransactionList
          transactions={transactions}
          onAdd={() => setIsAddDialogOpen(true)}
          onEdit={setEditingTransaction}
          onDelete={setDeletingTransaction}
        />
      </main>

      <AddTransactionDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAdd={handleAddTransaction}
      />

      <EditTransactionDialog
        transaction={editingTransaction}
        onEdit={handleEditTransaction}
        onClose={() => setEditingTransaction(null)}
      />

      <DeleteTransactionDialog
        transaction={deletingTransaction}
        onDelete={handleDeleteTransaction}
        onClose={() => setDeletingTransaction(null)}
      />
    </div>
  );
}
