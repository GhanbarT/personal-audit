import { TransactionList } from '@/app/[locale]/transactions/components/transaction-list';
import { getTransactions } from '@/lib/api/get-transactions';
import { Suspense } from 'react';
import { TransactionListSkeleton } from './components/transaction-list-skeleton';

export default function TransactionsPage() {
  return (
    <div className="bg-background min-h-screen">
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Suspense fallback={<TransactionListSkeleton />}>
          <TransactionList transactionsPromise={getTransactions()} />
        </Suspense>
      </main>
    </div>
  );
}
