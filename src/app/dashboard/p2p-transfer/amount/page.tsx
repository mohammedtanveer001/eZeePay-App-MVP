
'use client';

import { useState, Suspense, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, Send, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import { Toaster } from '@/components/ui/toaster';

const TRANSACTION_FEE = 1.05;

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="21" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);

function maskName(name: string): string {
    if (!name) return '...';
    const parts = name.split(' ');
    if (parts.length > 1) {
        const firstName = parts[0];
        const lastName = parts[parts.length - 1];
        const maskedFirst = firstName.charAt(0) + '*'.repeat(firstName.length - 1);
        const maskedLast = lastName.charAt(0) + '*'.repeat(lastName.length - 1);
        return `${maskedFirst} ${maskedLast}`;
    }
    return name.charAt(0) + '*'.repeat(name.length - 1);
}

function P2PAmountContent() {
    const [amount, setAmount] = useState('50.00');
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();

    const receiverName = searchParams.get('receiverName');
    const receiverMobile = searchParams.get('receiverMobile');

    // On mount, check if we have receiver details. If not, redirect.
    useEffect(() => {
        if (!receiverName || !receiverMobile) {
            router.replace('/dashboard/p2p-transfer');
        }
    }, [receiverName, receiverMobile, router]);
    
    // If we are about to render without receiver details, show loading.
    if (!receiverName || !receiverMobile) {
        return (
            <div className="flex items-center justify-center h-screen">Loading...</div>
        );
    }

    const total = parseFloat(amount || '0') + TRANSACTION_FEE;

    const handleContinue = () => {
        if (!amount || parseFloat(amount) <= 0) {
            toast({
                variant: 'destructive',
                title: 'Invalid Amount',
                description: 'Please enter a valid amount to send.',
            });
            return;
        }

        const params = new URLSearchParams({
            amount,
            receiverName: receiverName,
            receiverMobile: receiverMobile,
            fee: TRANSACTION_FEE.toFixed(2),
        });

        router.push(`/dashboard/p2p-transfer/confirmation?${params.toString()}`);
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
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/p2p-transfer">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        eZ to eZ Transfer
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 space-y-4 overflow-y-auto pb-36">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                        <UserCheck className="h-8 w-8 text-green-600 mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Sending to</p>
                        <p className="font-bold text-lg text-green-700">{maskName(receiverName)}</p>
                        <p className="text-sm text-muted-foreground">{receiverMobile}</p>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Enter Amount</CardTitle>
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

                <div
                    className="fixed bottom-20 left-0 right-0 max-w-sm mx-auto p-4 border-t bg-white"
                >
                    <Button onClick={handleContinue} size="lg" className="w-full bg-[#00bf63] hover:bg-[#00bf63]/90 text-white" disabled={!receiverName || !amount || parseFloat(amount) <= 0}>
                         <Send className="mr-2 h-5 w-5" />
                        Continue
                    </Button>
                </div>
                 <BottomNavBar />
            </div>
        </main>
    );
}

export default function P2PAmountPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <P2PAmountContent />
        </Suspense>
    );
}
