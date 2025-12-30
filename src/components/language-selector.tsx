"use client";

import Link from 'next/link';
import { FinVerseLogo } from '@/components/finverse-logo';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from '@/components/ui/card';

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
    <Card className="w-full max-w-2xl shadow-2xl">
      <CardHeader className="items-center text-center space-y-4 pt-8">
        <FinVerseLogo />
        <CardDescription className="text-lg pt-2">
          Select your preferred language
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 sm:p-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {languages.map((lang) => (
            <Button
              key={lang.name}
              variant="outline"
              className="h-28 flex-col gap-2 text-lg font-medium hover:bg-primary/10 hover:border-primary/50 transition-all duration-200"
              asChild
            >
              <Link href={lang.href}>
                <span className="text-4xl font-bold text-primary">
                  {lang.code}
                </span>
                <span>{lang.name}</span>
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
