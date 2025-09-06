import { formatAmount } from '@/app/[locale]/transactions/functions/format-amount';
import { getCategoryColor } from '@/app/[locale]/transactions/functions/get-category-color';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Transaction, TransactionEventHandlers } from '@/types/transaction';
import { Edit, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface TransactionRowProps extends TransactionEventHandlers {
  transaction: Transaction;
  variant?: 'table' | 'card';
}

export function TransactionRow({
  transaction,
  onEdit,
  onDelete,
  variant = 'table',
}: TransactionRowProps) {
  const t = useTranslations('transactions.list.row');
  const tCategory = useTranslations('transactions.categories');

  if (variant === 'card') {
    return (
      <div className="border-border/50 bg-card flex flex-col gap-2 rounded-lg border p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground font-mono text-xs">
            #{transaction.id}
          </span>
          <span className="text-foreground font-semibold">
            {formatAmount(transaction.amount)}
          </span>
        </div>
        <div className="text-foreground font-medium">{transaction.title}</div>
        <div className="flex items-center gap-2">
          <Badge className={getCategoryColor(transaction.category)}>
            {tCategory(`${transaction.category}`.toLowerCase())}
          </Badge>
          <Badge variant={transaction.active ? 'default' : 'secondary'}>
            {transaction.active ? t('active') : t('inactive')}
          </Badge>
        </div>
        <div className="mt-2 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onEdit(transaction)}
            className="h-8 w-8 p-0"
          >
            <Edit className="h-3 w-3" />
            <span className="sr-only">{t('edit')}</span>
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDelete(transaction)}
            className="text-destructive hover:text-destructive-foreground hover:bg-destructive h-8 w-8 p-0"
          >
            <Trash2 className="h-3 w-3" />
            <span className="sr-only">{t('delete')}</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="border-border/50 hover:bg-secondary/50 grid grid-cols-12 gap-4 rounded-lg border-b px-2 py-3 transition-colors">
      <div className="col-span-1 flex items-center">
        <span className="text-muted-foreground font-mono text-sm">
          #{transaction.id}
        </span>
      </div>

      <div className="col-span-3 flex items-center">
        <span className="text-foreground font-medium text-pretty">
          {transaction.title}
        </span>
      </div>

      <div className="col-span-2 flex items-center">
        <Badge className={getCategoryColor(transaction.category)}>
          {tCategory(`${transaction.category}`.toLowerCase())}
        </Badge>
      </div>

      <div className="col-span-2 flex items-center">
        <span className="text-foreground font-semibold">
          {formatAmount(transaction.amount)}
        </span>
      </div>

      <div className="col-span-2 flex items-center">
        <Badge variant={transaction.active ? 'default' : 'secondary'}>
          {transaction.active ? t('active') : t('inactive')}
        </Badge>
      </div>

      <div className="col-span-2 flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => onEdit(transaction)}
          className="h-8 w-8 p-0"
        >
          <Edit className="h-3 w-3" />
          <span className="sr-only">{t('edit')}</span>
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onDelete(transaction)}
          className="text-destructive hover:text-destructive-foreground hover:bg-destructive h-8 w-8 p-0"
        >
          <Trash2 className="h-3 w-3" />
          <span className="sr-only">{t('delete')}</span>
        </Button>
      </div>
    </div>
  );
}
