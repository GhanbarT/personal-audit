import { formatAmount } from '@/app/[locale]/transactions/functions/format-amount';
import { getCategoryColor } from '@/app/[locale]/transactions/functions/get-category-color';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Transaction, TransactionEventHandlers } from '@/types/transaction';
import { Edit, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface TransactionRowProps extends TransactionEventHandlers {
  transaction: Transaction;
}

export function TransactionRow({
  transaction,
  onEdit,
  onDelete,
}: TransactionRowProps) {
  const t = useTranslations('transactions.list.row');
  const tCategory = useTranslations('transactions.categories');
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
