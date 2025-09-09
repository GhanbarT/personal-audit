'use client';

import { AddTransactionDialog } from '@/app/[locale]/transactions/components/dialogs/add-transaction-dialog';
import { DeleteTransactionDialog } from '@/app/[locale]/transactions/components/dialogs/delete-transaction-dialog';
import { EditTransactionDialog } from '@/app/[locale]/transactions/components/dialogs/edit-transaction-dialog';
import { TransactionRow } from '@/app/[locale]/transactions/components/transaction-row';
import { RippleButton } from '@/components/animate-ui/buttons/ripple';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Transaction } from '@/types/transaction';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { use, useState } from 'react';

interface TransactionListProps {
  transactionsPromise: Promise<Transaction[]>;
}

export function TransactionList({ transactionsPromise }: TransactionListProps) {
  const t = useTranslations('transactions.list');
  const initialTransactions = use(transactionsPromise);
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  // TODO: use nuqs (QueryState) for get editing transaction id and edit transaction from transactions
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground text-2xl font-bold">{t('title')}</h2>
          <p className="text-muted-foreground">{t('subtitle')}</p>
        </div>
        <RippleButton
          onClick={() => setIsAddDialogOpen(true)}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Plus className="mr-2 h-4 w-4" />
          {t('add')}
        </RippleButton>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{t('history')}</CardTitle>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-muted-foreground">{t('noTransactions')}</p>
              <Button
                onClick={() => setIsAddDialogOpen(true)}
                variant="outline"
                className="mt-4 bg-transparent"
              >
                <Plus className="mr-2 h-4 w-4" />
                {t('addFirst')}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Header Row */}
              <div className="border-border text-muted-foreground grid grid-cols-12 gap-4 border-b pb-2 text-sm font-medium">
                <div className="col-span-1">{t('id')}</div>
                <div className="col-span-3">{t('titleCol')}</div>
                <div className="col-span-2">{t('category')}</div>
                <div className="col-span-2">{t('amount')}</div>
                <div className="col-span-2">{t('status')}</div>
                <div className="col-span-2">{t('actions')}</div>
              </div>

              {transactions.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                  onEdit={setEditingTransaction}
                  onDelete={setDeletingTransaction}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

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
