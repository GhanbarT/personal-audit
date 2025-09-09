import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CATEGORIES, Category } from '@/types/transaction';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

// Step 1: Category Selection
interface Step1CategorySelectProps {
  onCategorySelect: (category: Category) => void;
  error?: string;
}

export function Step1CategorySelect({
  onCategorySelect,
  error,
}: Step1CategorySelectProps) {
  const t = useTranslations('transactions.addDialog');
  const tCategory = useTranslations('transactions.categories');

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="category" className="text-sm font-medium">
          {t('step1Title')}
        </Label>
        <p className="text-muted-foreground text-sm">{t('step1Subtitle')}</p>
      </div>

      <Select onValueChange={(value: Category) => onCategorySelect(value)}>
        <SelectTrigger id="category">
          <SelectValue placeholder={t('step1SelectPlaceholder')} />
        </SelectTrigger>
        <SelectContent>
          {CATEGORIES.map((category) => (
            <SelectItem key={category} value={category}>
              {tCategory(`${category}`.toLowerCase())}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}

// Step 2: Transaction Details
const step2Schema = z.object({
  amount: z
    .number({ error: 'Amount is required' })
    .positive('Amount must be greater than 0'),
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title must be less than 100 characters'),
});

type Step2Data = z.infer<typeof step2Schema>;

interface Step2TransactionDetailsProps {
  onSubmit: (data: Step2Data) => void;
  onBack: () => void;
}

export function Step2TransactionDetails({
                                          onSubmit,
                                          onBack,
                                        }: Step2TransactionDetailsProps) {
  const t = useTranslations('transactions.addDialog');

  const form = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
  });

  // Helper mapping to keep translation logic clean
  const errorTranslationMap: { [key: string]: string } = {
    'Title is required': 'titleRequired',
    'Title must be less than 100 characters': 'titleMax',
    'Amount is required': 'amountRequired',
    'Amount must be greater than 0': 'amountPositive',
  };

  const getErrorTranslation = (message?: string) => {
    if (!message) return '';
    const key = errorTranslationMap[message];
    return key ? t(key) : message;
  };

  return (
    // Adjusted form spacing for a cleaner look
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="title" className="text-sm font-medium">
          {t('step2Title')}
        </Label>
        <Input
          id="title"
          {...form.register('title')}
          placeholder={t('step2TitlePlaceholder')}
        />
        <div className="h-5">
          {form.formState.errors.title && (
            <p className="text-sm text-destructive">
              {getErrorTranslation(form.formState.errors.title.message)}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="amount" className="text-sm font-medium">
          {t('step2Amount')}
        </Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          {...form.register('amount', { valueAsNumber: true })}
          placeholder={t('step2AmountPlaceholder')}
        />
        <div className="h-5">
          {form.formState.errors.amount && (
            <p className="text-sm text-destructive">
              {getErrorTranslation(form.formState.errors.amount.message)}
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-between pt-2">
        <Button type="button" variant="ghost" onClick={onBack}>
          {t('step2Back')}
        </Button>
        <Button type="submit">{t('step2Add')}</Button>
      </div>
    </form>
  );
}