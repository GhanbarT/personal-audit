import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CATEGORIES, Category } from '@/types/transaction';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  Car,
  Clapperboard,
  Hospital,
  Utensils,
} from 'lucide-react';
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
      <div className="grid grid-cols-2 gap-3">
        {CATEGORIES.map((category) => (
          <Button
            key={category}
            variant="outline"
            className="hover:bg-accent hover:text-accent-foreground flex h-16 flex-col items-center justify-center gap-2 bg-transparent transition-colors"
            onClick={() => onCategorySelect(category)}
          >
            <span className="text-7xl">
              {category === 'Health' && <Hospital className="h-6 w-6" />}
              {category === 'Car' && <Car className="h-6 w-6" />}
              {category === 'Food' && <Utensils className="h-6 w-6" />}
              {category === 'Entertainment' && (
                <Clapperboard className="h-6 w-6" />
              )}
            </span>
            <span className="text-sm font-medium">
              {tCategory(`${category}`.toLowerCase())}
            </span>
          </Button>
        ))}
      </div>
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
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title" className="text-sm font-medium">
          {t('step2Title')}
        </Label>
        <Input
          id="title"
          {...form.register('title')}
          placeholder={t('step2TitlePlaceholder')}
        />
        {form.formState.errors.title && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {form.formState.errors.title.message === 'Title is required'
                ? t('titleRequired')
                : form.formState.errors.title.message ===
                    'Title must be less than 100 characters'
                  ? t('titleMax')
                  : form.formState.errors.title.message}
            </AlertDescription>
          </Alert>
        )}
      </div>
      <div className="space-y-2">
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
        {form.formState.errors.amount && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {form.formState.errors.amount.message === 'Amount is required'
                ? t('amountRequired')
                : form.formState.errors.amount.message ===
                    'Amount must be greater than 0'
                  ? t('amountPositive')
                  : form.formState.errors.amount.message}
            </AlertDescription>
          </Alert>
        )}
      </div>
      <div className="flex justify-between">
        <Button type="button" variant="ghost" onClick={onBack}>
          {t('step2Back')}
        </Button>
        <Button type="submit">{t('step2Add')}</Button>
      </div>
    </form>
  );
}
