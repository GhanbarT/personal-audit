import { getCategoryColor } from '@/app/transactions/components/get-category-color';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Transaction, TransactionEventHandlers } from '@/types/transaction';
import { Edit, Trash2 } from 'lucide-react';

interface TransactionRowProps extends TransactionEventHandlers {
  transaction: Transaction;
}

export function TransactionRow({
  transaction,
  onEdit,
  onDelete,
}: TransactionRowProps) {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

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
          {transaction.category}
        </Badge>
      </div>

      <div className="col-span-2 flex items-center">
        <span className="text-foreground font-semibold">
          {formatAmount(transaction.amount)}
        </span>
      </div>

      <div className="col-span-2 flex items-center">
        <Badge variant={transaction.active ? 'default' : 'secondary'}>
          {transaction.active ? 'Active' : 'Inactive'}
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
          <span className="sr-only">Edit transaction</span>
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onDelete(transaction)}
          className="text-destructive hover:text-destructive-foreground hover:bg-destructive h-8 w-8 p-0"
        >
          <Trash2 className="h-3 w-3" />
          <span className="sr-only">Delete transaction</span>
        </Button>
      </div>
    </div>
  );
}
