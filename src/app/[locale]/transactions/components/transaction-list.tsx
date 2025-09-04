import { TransactionRow } from '@/app/[locale]/transactions/components/transaction-row';
import { RippleButton } from '@/components/animate-ui/buttons/ripple'; // Make sure the import path is correct
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Transaction, TransactionEventHandlers } from '@/types/transaction';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface TransactionListProps extends TransactionEventHandlers {
  transactions: Transaction[];
  onAdd: () => void;
}

export function TransactionList({
  transactions,
  onAdd,
  onEdit,
  onDelete,
}: TransactionListProps) {
  const t = useTranslations('transactions.list');
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground text-2xl font-bold">{t('title')}</h2>
          <p className="text-muted-foreground">
            {t('subtitle')}
          </p>
        </div>
        <RippleButton
          onClick={onAdd}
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
                onClick={onAdd}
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
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
