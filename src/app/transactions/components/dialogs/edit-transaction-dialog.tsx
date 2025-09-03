'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { Transaction } from '@/types/transaction';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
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
  const form = useForm<EditData>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      active: transaction?.active ?? true,
    },
  });

  // Reset form when transaction changes
  if (transaction && form.getValues().active !== transaction.active) {
    form.reset({ active: transaction.active });
  }

  const handleSubmit = (data: EditData) => {
    if (!transaction) return;

    const updatedTransaction: Transaction = {
      ...transaction,
      active: data.active,
    };

    onEdit(updatedTransaction);
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      Health: 'bg-chart-3 text-white',
      Car: 'bg-chart-1 text-white',
      Food: 'bg-chart-4 text-white',
      Entertainment: 'bg-chart-5 text-white',
    };
    return (
      colors[category as keyof typeof colors] ||
      'bg-muted text-muted-foreground'
    );
  };

  if (!transaction) return null;

  return (
    <Dialog open={!!transaction} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Transaction</DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          {/* Read-only transaction details */}
          <div className="bg-secondary/50 space-y-4 rounded-lg p-4">
            <h3 className="text-muted-foreground text-sm font-medium">
              Transaction Details
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="text-muted-foreground text-xs">ID</Label>
                <p className="font-mono text-sm">#{transaction.id}</p>
              </div>

              <div className="space-y-1">
                <Label className="text-muted-foreground text-xs">Amount</Label>
                <p className="text-sm font-semibold">
                  {formatAmount(transaction.amount)}
                </p>
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-muted-foreground text-xs">Title</Label>
              <p className="text-sm text-pretty">{transaction.title}</p>
            </div>

            <div className="space-y-1">
              <Label className="text-muted-foreground text-xs">Category</Label>
              <div>
                <Badge className={getCategoryColor(transaction.category)}>
                  {transaction.category}
                </Badge>
              </div>
            </div>
          </div>

          {/* Editable active status */}
          <div className="space-y-4">
            <div className="space-y-3">
              <Label className="text-sm font-medium">Status *</Label>
              <RadioGroup
                value={form.watch('active').toString()}
                onValueChange={(value) =>
                  form.setValue('active', value === 'true')
                }
                className="flex gap-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="active" />
                  <Label htmlFor="active" className="cursor-pointer text-sm">
                    Active
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="inactive" />
                  <Label htmlFor="inactive" className="cursor-pointer text-sm">
                    Inactive
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="text-muted-foreground bg-muted/30 rounded-md p-3 text-xs">
              <p>
                Note: Only the status can be modified. All other transaction
                details are read-only.
              </p>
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
              type="submit"
              className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1"
            >
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
