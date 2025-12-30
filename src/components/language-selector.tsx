"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const languages = [
  { name: 'English', code: 'EN', href: '/register' },
  { name: 'Hindi', code: 'हिं', href: '/register' },
  { name: 'Urdu', code: 'اردو', href: '/register' },
  { name: 'Arabic', code: 'ع', href: '/register' },
  { name: 'Malayalam', code: 'മ', href: '/register' },
  { name: 'Tamil', code: 'த', href: '/register' },
  { name: 'Telugu', code: 'తె', href: '/register' },
  { name: 'Bangla', code: 'বা', href: '/register' },
  { name: 'Hinglish', code: 'Hing', href: '/register' },
];

export function LanguageSelector() {
  return (
    <div className="flex flex-col h-full">
      <header className="bg-accent text-accent-foreground p-4 text-center font-semibold text-lg">
        Select your preferred language
      </header>
      <div className="flex-grow p-6 sm:p-8">
        <div className="grid grid-cols-3 gap-6">
          {languages.map((lang) => (
            <Button
              key={lang.name}
              variant="outline"
              className={cn(
                "h-24 w-24 rounded-full flex-col gap-1 text-base font-medium transition-all duration-200 border-2 bg-white",
                lang.code === 'EN'
                  ? 'border-primary'
                  : 'border-gray-300'
              )}
              asChild
            >
              <Link href={lang.href}>
                <span className={cn(
                  "text-3xl font-bold",
                   lang.code === 'EN' ? 'text-primary' : 'text-foreground'
                  )}>
                  {lang.code}
                </span>
                <span className="text-xs">{lang.name}</span>
              </Link>
            </Button>
          ))}
        </div>
      </div>
      <footer className="p-6 mt-auto">
        <Button asChild className="w-full" size="lg">
            <Link href="/register">Continue</Link>
        </Button>
      </footer>
    </div>
  );
}
