import { PiggyBank } from 'lucide-react';

export function FinVerseLogo() {
  return (
    <div className="flex items-center justify-center gap-2 text-primary">
      <PiggyBank className="h-10 w-10" />
      <span className="text-3xl font-bold font-headline tracking-tight">FinVerse</span>
    </div>
  );
}
