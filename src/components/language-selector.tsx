"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

const languages = [
  { name: 'English', code: 'EN', href: '/login' },
  { name: 'Hindi', code: 'हिं', href: '/login' },
  { name: 'Urdu', code: 'اردو', href: '/login' },
  { name: 'Arabic', code: 'ع', href: '/login' },
  { name: 'Malayalam', code: 'മ', href: '/login' },
  { name: 'Tamil', code: 'த', href: '/login' },
  { name: 'Telugu', code: 'తె', href: '/login' },
  { name: 'Bangla', code: 'বা', href: '/login' },
  { name: 'Hinglish', code: 'Hing', href: '/login' },
];

export function LanguageSelector() {
  return (
    <div className="flex flex-col h-full bg-white">
      <header className="bg-[#fcd739] text-[#0e1a64] p-4 text-center font-semibold text-lg">
        Select your preferred language
      </header>
      <div className="flex-grow p-6 sm:p-8 flex items-center justify-center">
        <div className="grid grid-cols-3 gap-6 justify-items-center">
          {languages.map((lang) => (
            <div key={lang.name} className="relative">
              <Link href={lang.href}>
                <div
                  className={cn(
                    "h-24 w-24 rounded-full flex flex-col items-center justify-center gap-1 text-base font-medium transition-all duration-200 border-2 bg-white",
                    lang.code === 'EN'
                      ? 'border-[#00bf63]'
                      : 'border-gray-300'
                  )}
                >
                  <span className={cn(
                    "text-3xl font-bold",
                     lang.code === 'EN' ? 'text-[#00bf63]' : 'text-foreground'
                    )}>
                    {lang.code}
                  </span>
                  <span className="text-xs text-gray-600">{lang.name}</span>
                </div>
              </Link>
              {lang.code === 'EN' && (
                <div className="absolute -top-2 -right-2 bg-[#00bf63] rounded-full p-1">
                  <Check className="h-4 w-4 text-white" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <footer className="p-6 mt-auto">
        <Button asChild className="w-full bg-[#0e1a64] hover:bg-[#0e1a64]/90" size="lg">
            <Link href="/login">Save</Link>
        </Button>
      </footer>
    </div>
  );
}
