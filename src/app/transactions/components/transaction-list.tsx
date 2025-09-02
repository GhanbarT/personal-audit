'use client';

import { getCategoryColor } from '@/app/transactions/components/get-category-color';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Transaction } from '@/types/transaction';
import { Edit, Plus, Trash2 } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onAdd: () => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

export function TransactionList({
  transactions,
  onAdd,
  onEdit,
  onDelete,
}: TransactionListProps) {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground text-2xl font-bold">Transactions</h2>
          <p className="text-muted-foreground">
            Manage your financial transactions
          </p>
        </div>
        <Button
          onClick={onAdd}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Transaction
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-muted-foreground">No transactions found</p>
              <Button
                onClick={onAdd}
                variant="outline"
                className="mt-4 bg-transparent"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add your first transaction
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Header Row */}
              <div className="border-border text-muted-foreground grid grid-cols-12 gap-4 border-b pb-2 text-sm font-medium">
                <div className="col-span-1">ID</div>
                <div className="col-span-3">Title</div>
                <div className="col-span-2">Category</div>
                <div className="col-span-2">Amount</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-2">Actions</div>
              </div>

              {/* Transaction Rows */}
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="border-border/50 hover:bg-secondary/50 grid grid-cols-12 gap-4 rounded-lg border-b px-2 py-3 transition-colors"
                >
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
                    <Badge
                      variant={transaction.active ? 'default' : 'secondary'}
                    >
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
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
