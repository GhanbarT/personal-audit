'use client';

import { getCategoryColor } from '@/app/transactions/components/get-category-color';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Transaction } from '@/types/transaction';
import { AlertTriangle } from 'lucide-react';

interface DeleteTransactionDialogProps {
  transaction: Transaction | null;
  onDelete: (id: number) => void;
  onClose: () => void;
}

export function DeleteTransactionDialog({
  transaction,
  onDelete,
  onClose,
}: DeleteTransactionDialogProps) {
  const handleConfirmDelete = () => {
    if (!transaction) return;
    onDelete(transaction.id);
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (!transaction) return null;

  return (
    <Dialog open={!!transaction} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-destructive flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Delete Transaction
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              This action cannot be undone. The transaction will be permanently
              deleted from your records.
            </AlertDescription>
          </Alert>

          {/* Transaction details to be deleted */}
          <div className="bg-secondary/50 border-destructive/20 space-y-4 rounded-lg border p-4">
            <h3 className="text-muted-foreground text-sm font-medium">
              Transaction to be deleted:
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">ID:</span>
                <span className="font-mono text-sm">#{transaction.id}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">Title:</span>
                <span className="text-sm font-medium text-pretty">
                  {transaction.title}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">Amount:</span>
                <span className="text-sm font-semibold">
                  {formatAmount(transaction.amount)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">Category:</span>
                <Badge className={getCategoryColor(transaction.category)}>
                  {transaction.category}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">Status:</span>
                <Badge variant={transaction.active ? 'default' : 'secondary'}>
                  {transaction.active ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground flex-1"
            >
              Delete Transaction
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
