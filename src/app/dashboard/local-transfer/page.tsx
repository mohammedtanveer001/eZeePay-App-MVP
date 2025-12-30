'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Landmark, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const TRANSACTION_FEE = 10;

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="21" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);

export default function LocalTransferPage() {
    const [amount, setAmount] = useState('100.00');
    const router = useRouter();

    const total = parseFloat(amount || '0') + TRANSACTION_FEE;

    const handleContinue = () => {
        router.push(`/dashboard/local-transfer/add-beneficiary?amount=${amount}`);
    }

    const handleAmountChange = (value: string) => {
        setAmount(value);
    }

    const handleBlur = () => {
        const value = parseFloat(amount);
        if (!isNaN(value)) {
            setAmount(value.toFixed(2));
        } else if (amount === '') {
            setAmount('0.00');
        }
    }

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/all-features">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Local Transfer
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Enter Amount</CardTitle>
                            <CardDescription>How much would you like to send?</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <div className="relative">
                               <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                    <UaeFlagIcon />
                                    <span className="font-bold text-lg">AED</span>
                               </div>
                                <Input 
                                    type="number"
                                    inputMode="decimal"
                                    value={amount}
                                    onChange={(e) => handleAmountChange(e.target.value)}
                                    onBlur={handleBlur}
                                    className="h-20 text-4xl font-bold text-right pr-4 no-spinner"
                                    placeholder="0.00"
                                />
                           </div>
                           <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Transfer fee</span>
                                    <span className="font-medium">AED {TRANSACTION_FEE.toFixed(2)}</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-bold text-base">
                                    <span>You will pay</span>
                                    <span>AED {total.toFixed(2)}</span>
                                </div>
                           </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="p-4 mt-auto border-t bg-white">
                    <Button onClick={handleContinue} size="lg" className="w-full" disabled={!amount || parseFloat(amount) <= 0}>
                        Continue
                    </Button>
                </div>
            </div>
        </main>
    );
}
