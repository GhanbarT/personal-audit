'use client';

import { formatAmount } from '@/app/[locale]/transactions/functions/format-amount';
import { getCategoryColor } from '@/app/[locale]/transactions/functions/get-category-color';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/animate-ui/radix/dialog';
import type { Transaction } from '@/types/transaction';
import { AlertTriangle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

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
  const t = useTranslations('transactions.deleteDialog');
  const tCategory = useTranslations('transactions.categories');

  const handleConfirmDelete = () => {
    if (!transaction) return;
    onDelete(transaction.id);
    toast.success(t('deleteSuccess'));
  };

  if (!transaction) return null;
  const descriptionId = 'delete-transaction-dialog-description';
  return (
    <Dialog
      open={!!transaction}
      onOpenChange={onClose}
      aria-describedby={descriptionId}
    >
      <DialogContent
        className="sm:max-w-md"
        aria-describedby={descriptionId}
      >
        <DialogHeader>
          <DialogTitle className="text-destructive flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            {t('title')}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <Alert variant="destructive">
            <AlertDescription id={descriptionId}>
              {t('warningTitle')} {t('warningDesc')}
            </AlertDescription>
          </Alert>
          <div className="bg-secondary/50 border-destructive/20 space-y-4 rounded-lg border p-4">
            <h3 className="text-muted-foreground text-sm font-medium">
              {t('toBeDeleted')}
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">{t('id')}</span>
                <span className="font-mono text-sm">#{transaction.id}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  {t('titleCol')}
                </span>
                <span className="text-sm font-medium text-pretty">
                  {transaction.title}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  {t('amount')}
                </span>
                <span className="text-sm font-semibold">
                  {formatAmount(transaction.amount)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  {t('category')}
                </span>
                <Badge className={getCategoryColor(transaction.category)}>
                  {tCategory(`${transaction.category}`.toLowerCase())}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  {t('status')}
                </span>
                <Badge variant={transaction.active ? 'default' : 'secondary'}>
                  {transaction.active ? t('active') : t('inactive')}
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
              {t('cancel')}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground flex-1"
            >
              {t('confirm')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
