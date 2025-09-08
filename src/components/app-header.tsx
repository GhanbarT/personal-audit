'use client';

import { RippleButton } from '@/components/animate-ui/buttons/ripple';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/animate-ui/radix/dropdown-menu';
import { usePathname } from '@/i18n/navigation';
import { Languages, Laptop2, Moon, Sun } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import React from 'react';

export function AppHeader() {
  const t = useTranslations('header');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  const changeLanguage = (newLocale: string) => {
    if (newLocale !== locale) {
      router.replace(`/${newLocale}${pathname}`);
    }
  };

  return (
    <header className="text-white border-primary/30 bg-primary/20 sticky top-2 z-50 mx-auto mb-4 flex w-full items-center justify-between gap-4 rounded-xl border p-2 px-4 backdrop-blur-md">
      <div className="max-w-6xl">
        <h1 className="text-3xl font-bold text-balance">{t('title')}</h1>
        {/*<p className="text-primary-foreground/80 mt-2">{t('subtitle')}</p>*/}
      </div>
      <div className="flex items-center gap-2">
        {/* Language Dropdown Menu */}
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <RippleButton
              variant="secondary"
              className="rounded-md px-4 py-2 text-sm"
              aria-label={t('languageAria')}
            >
              <Languages className="h-4 w-4" />
              {t('language')}
            </RippleButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-40">
            <DropdownMenuItem
              className="cursor-pointer"
              onSelect={() => changeLanguage('en')}
            >
              {t('english')}
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer"
              onSelect={() => changeLanguage('fa')}
            >
              {t('farsi')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {/* Theme Switcher Dropdown */}
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <RippleButton
              variant="secondary"
              className="rounded-md px-2 py-2 text-sm"
              aria-label={t('themeAria')}
            >
              {theme === 'dark' ? (
                <Moon className="h-4 w-4" />
              ) : theme === 'light' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Laptop2 className="h-4 w-4" />
              )}
            </RippleButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-32">
            <DropdownMenuItem
              onSelect={() => setTheme('light')}
              className="flex cursor-pointer items-center gap-2"
            >
              <Sun className="h-4 w-4" /> {t('light')}
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => setTheme('dark')}
              className="flex cursor-pointer items-center gap-2"
            >
              <Moon className="h-4 w-4" /> {t('dark')}
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => setTheme('system')}
              className="flex cursor-pointer items-center gap-2"
            >
              <Laptop2 className="h-4 w-4" /> {t('system')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
