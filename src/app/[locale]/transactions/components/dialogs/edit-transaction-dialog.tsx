'use client';

import { formatAmount } from '@/app/[locale]/transactions/functions/format-amount';
import { getCategoryColor } from '@/app/[locale]/transactions/functions/get-category-color';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/animate-ui/radix/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { Transaction } from '@/types/transaction';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

// Edit schema - only active status can be changed
const editSchema = z.object({
  active: z.boolean(),
});

type EditData = z.infer<typeof editSchema>;

interface EditTransactionDialogProps {
  transaction: Transaction | null;
  onEdit: (transaction: Transaction) => void;
  onClose: () => void;
}

export function EditTransactionDialog({
  transaction,
  onEdit,
  onClose,
}: EditTransactionDialogProps) {
  const t = useTranslations('transactions.editDialog');
  const tCategory = useTranslations('transactions.categories');

  const form = useForm<EditData>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      active: transaction?.active ?? true,
    },
  });

  useEffect(() => {
    if (transaction) {
      form.reset({ active: transaction.active });
    }
  }, [transaction, form.reset, form]);

  const handleSubmit = (data: EditData) => {
    if (!transaction) return;

    const updatedTransaction: Transaction = {
      ...transaction,
      active: data.active,
    };

    onEdit(updatedTransaction);
    toast.success(t('deleteSuccess'));
    onClose();
  };

  if (!transaction) return null;
  const descriptionId = 'edit-transaction-dialog-description';
  return (
    <Dialog
      open={!!transaction}
      onOpenChange={onClose}
      aria-describedby={descriptionId}
    >
      <DialogContent className="sm:max-w-md" aria-describedby={descriptionId}>
        <DialogHeader>
          <DialogTitle>{t('title')}</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <div className="bg-secondary/50 space-y-4 rounded-lg p-4">
            <h3
              id={descriptionId}
              className="text-muted-foreground text-sm font-medium"
            >
              {t('details')}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="text-muted-foreground text-xs">
                  {t('id')}
                </Label>
                <p className="font-mono text-sm">#{transaction.id}</p>
              </div>
              <div className="space-y-1">
                <Label className="text-muted-foreground text-xs">
                  {t('amount')}
                </Label>
                <p className="text-sm font-semibold">
                  {formatAmount(transaction.amount)}
                </p>
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-muted-foreground text-xs">
                {t('titleCol')}
              </Label>
              <p className="text-sm text-pretty">{transaction.title}</p>
            </div>
            <div className="space-y-1">
              <Label className="text-muted-foreground text-xs">
                {t('category')}
              </Label>
              <div>
                <Badge className={getCategoryColor(transaction.category)}>
                  {tCategory(`${transaction.category}`.toLowerCase())}
                </Badge>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-3">
              <Label className="text-sm font-medium">{t('status')}</Label>
              <RadioGroup
                value={form.watch('active') ? 'true' : 'false'}
                onValueChange={(value) => {
                  form.setValue('active', value === 'true');
                }}
                className="flex gap-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="active" />
                  <Label htmlFor="active" className="cursor-pointer text-sm">
                    {t('active')}
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="inactive" />
                  <Label htmlFor="inactive" className="cursor-pointer text-sm">
                    {t('inactive')}
                  </Label>
                </div>
              </RadioGroup>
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
              type="submit"
              className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1"
            >
              {t('save')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
