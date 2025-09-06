import { TransactionRow } from '@/app/[locale]/transactions/components/transaction-row';
import { RippleButton } from '@/components/animate-ui/buttons/ripple'; // Make sure the import path is correct
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Transaction, TransactionEventHandlers } from '@/types/transaction';
import { Inbox, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

interface TransactionListProps extends TransactionEventHandlers {
  transactions: Transaction[];
  onAdd: () => void;
}

function TransactionTableCard({
  children,
  className,
  ...rest
}: {
  children: React.ReactNode;
} & React.ComponentProps<typeof Card>) {
  const t = useTranslations('transactions.list');
  return (
    <Card {...rest} className={cn(className, 'overflow-x-auto')}>
      <CardHeader>
        <CardTitle className="text-lg">{t('history')}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function TransactionList({
  transactions,
  onAdd,
  onEdit,
  onDelete,
}: TransactionListProps) {
  const t = useTranslations('transactions.list');
  const [showTableOnMobile, setShowTableOnMobile] = useState(true);

  if (transactions.length === 0) {
    return (
      <TransactionTableCard>
        <div className="flex flex-col items-center justify-center py-16">
          <Inbox className="text-muted-foreground mb-4 h-12 w-12" />
          <h3 className="text-muted-foreground mb-2 text-xl font-semibold">
            {t('emptyTitle')}
          </h3>
          <p className="text-muted-foreground mb-4">{t('emptyDescription')}</p>
          <RippleButton onClick={onAdd} variant="default">
            <Plus className="mr-2 h-4 w-4" />
            {t('addFirst')}
          </RippleButton>
        </div>
      </TransactionTableCard>
    );
  }

  const tableHeader = (
    <div className="border-border text-muted-foreground grid grid-cols-12 gap-4 border-b pb-2 text-sm font-medium">
      <div className="col-span-1">{t('id')}</div>
      <div className="col-span-3">{t('titleCol')}</div>
      <div className="col-span-2">{t('category')}</div>
      <div className="col-span-2">{t('amount')}</div>
      <div className="col-span-2">{t('status')}</div>
      <div className="col-span-2">{t('actions')}</div>
    </div>
  );

  function renderTransactionRows(variant: 'table' | 'card' = 'table') {
    return transactions.map((transaction) => (
      <TransactionRow
        key={transaction.id}
        transaction={transaction}
        onEdit={onEdit}
        onDelete={onDelete}
        variant={variant}
      />
    ));
  }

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
      <div className="mb-2 flex items-center gap-2 md:hidden">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={showTableOnMobile}
            onChange={() => setShowTableOnMobile((v) => !v)}
            className="accent-accent h-4 w-4"
          />
          {showTableOnMobile ? t('showTableMode') : t('showCardMode')}
        </label>
      </div>

      <section>
        {/* Small screens */}
        <div className="block md:hidden">
          {showTableOnMobile ? (
            <TransactionTableCard>
              <div className="min-w-[600px] space-y-4">
                {tableHeader}
                {renderTransactionRows('table')}
              </div>
            </TransactionTableCard>
          ) : (
            <div className="space-y-4">{renderTransactionRows('card')}</div>
          )}
        </div>
        {/* Medium and up */}
        <div className="hidden md:block">
          <TransactionTableCard>
            <div className="min-w-[600px] space-y-4">
              {tableHeader}
              {renderTransactionRows('table')}
            </div>
          </TransactionTableCard>
        </div>
      </section>
    </div>
  );
}
