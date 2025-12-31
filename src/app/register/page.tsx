'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Fingerprint, Smartphone, CreditCard, KeyRound } from 'lucide-react';

const steps = [
    { icon: Fingerprint, text: 'Verify your Emirates ID' },
    { icon: Smartphone, text: 'Register your mobile number' },
    { icon: CreditCard, text: 'Activate your card' },
    { icon: KeyRound, text: 'Set up app password' },
    { icon: KeyRound, text: 'Set up your PIN' },
]

export default function RegisterPage() {
  const router = useRouter();

  return (
    <main className="flex justify-center bg-gray-100">
      <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
        <header className="p-4 bg-[#0e1a64] text-white text-center">
            <h1 className="text-2xl font-bold">Welcome to eZeePay</h1>
            <p className="text-sm text-blue-200">Let's get your account set up.</p>
        </header>
        
        <div className="flex-grow p-6 flex flex-col justify-center text-center">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>A few simple steps</CardTitle>
                    <CardDescription>To get started, we need to verify your identity and activate your card. It should only take a few minutes.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <ul className="space-y-3 text-left">
                       {steps.map((step, index) => {
                           const Icon = step.icon;
                           return (
                            <li key={index} className="flex items-center gap-4">
                                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 text-primary">
                                    <Icon className="h-6 w-6 text-blue-600" />
                                </div>
                                <span className="font-semibold text-gray-700">{step.text}</span>
                            </li>
                           )
                       })}
                   </ul>
                </CardContent>
            </Card>
        </div>

        <div className="p-6 mt-auto border-t">
            <Button size="lg" className="w-full" onClick={() => router.push('/register/verify-eid')}>
                Let's Start
            </Button>
            <p className="text-xs text-center text-muted-foreground mt-3">
                Already have an account? <Link href="/login" className="font-bold text-primary">Log in</Link>
            </p>
        </div>
      </div>
    </main>
  );
}
