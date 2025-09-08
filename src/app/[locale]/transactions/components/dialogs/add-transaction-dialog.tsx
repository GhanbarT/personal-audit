'use client';

import {
  Step1CategorySelect,
  Step2TransactionDetails,
} from '@/app/[locale]/transactions/components/dialogs/add-transaction-steps';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/animate-ui/radix/dialog';
import { Button } from '@/components/ui/button';
import { getNextId } from '@/lib/mock-data';
import type { Category, Transaction } from '@/types/transaction';
import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

interface AddTransactionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (transaction: Transaction) => void;
}

export function AddTransactionDialog({
  open,
  onOpenChange,
  onAdd,
}: AddTransactionDialogProps) {
  const t = useTranslations('transactions.addDialog');
  const tCategory = useTranslations('transactions.categories');

  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [categoryError, setCategoryError] = useState<string | null>(null);

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    setCategoryError(null);
    setCurrentStep(2);
  };

  const handleStep2Submit = (data: { amount: number; title: string }) => {
    if (!selectedCategory) return;
    const newTransaction: Transaction = {
      id: getNextId(),
      amount: data.amount,
      title: data.title,
      category: selectedCategory,
      active: true,
    };
    onAdd(newTransaction);
    handleClose();
  };

  const handleClose = () => {
    setCurrentStep(1);
    setSelectedCategory(null);
    setCategoryError(null);
    onOpenChange(false);
  };

  const handleBackToStep1 = () => {
    setCurrentStep(1);
    setSelectedCategory(null);
    setCategoryError(null);
  };

  const descriptionId = 'add-transaction-dialog-description';
  // remove close icon
  return (
    <Dialog
      open={open}
      onOpenChange={handleClose}
      aria-describedby={descriptionId}
    >
      <DialogContent className="sm:max-w-md" aria-describedby={descriptionId}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2" id={descriptionId}>
            {currentStep === 2 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBackToStep1}
                className="h-6 w-6 p-0"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">{t('backToCategory')}</span>
              </Button>
            )}
            {t('stepTitle', { currentStep })}
          </DialogTitle>
        </DialogHeader>
        {currentStep === 1 && (
          <Step1CategorySelect
            onCategorySelect={handleCategorySelect}
            error={categoryError ? t('categoryError') : undefined}
          />
        )}
        {currentStep === 2 && selectedCategory && (
          <>
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">
                {t('categoryLabel')}{' '}
                <span className="text-foreground font-medium">
                  {tCategory(`${selectedCategory}`.toLowerCase())}
                </span>
              </p>
            </div>
            <Step2TransactionDetails
              onSubmit={handleStep2Submit}
              onBack={handleBackToStep1}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
