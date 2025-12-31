
'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { transactions as defaultTransactions, Transaction } from '@/lib/transactions';
import { Toaster } from '@/components/ui/toaster';

const TRANSACTION_FEE = 1;

function ConfirmationContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { toast } = useToast();

    const mobileNumber = searchParams.get('mobileNumber');
    const operator = searchParams.get('operator');
    const planName = searchParams.get('planName');
    const price = parseFloat(searchParams.get('price') || '0');
    const validity = searchParams.get('validity');

    const totalAmount = price + TRANSACTION_FEE;

    const handleConfirm = () => {
        const currentBalance = parseFloat(sessionStorage.getItem('accountBalance') || '0');
        if (currentBalance < totalAmount) {
            toast({ variant: 'destructive', title: 'Insufficient Funds', description: 'You do not have enough balance.' });
            return;
        }

        const newBalance = currentBalance - totalAmount;
        sessionStorage.setItem('accountBalance', String(newBalance));

        const storedTransactions = sessionStorage.getItem('transactions');
        const currentTransactions: Transaction[] = storedTransactions ? JSON.parse(storedTransactions) : defaultTransactions;
        
        const txnRef = `EZINTL${Date.now()}`;

        const newTransaction: Transaction = {
            id: txnRef,
            icon: 'MTU',
            description: 'Intl. Mobile Top-up',
            subDescription: `${operator} - ${mobileNumber}`,
            amount: `- AED ${totalAmount.toFixed(2)}`,
            time: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' '),
            status: 'Completed',
            from: 'Main Account (**** 1234)',
            to: mobileNumber || '',
            fee: `AED ${TRANSACTION_FEE.toFixed(2)}`,
        };

        const updatedTransactions = [newTransaction, ...currentTransactions];
        sessionStorage.setItem('transactions', JSON.stringify(updatedTransactions));
        
        const statusParams = new URLSearchParams({
            txnRef,
            mobileNumber: mobileNumber || '',
            planName: planName || '',
            price: price.toFixed(2),
        });
        router.push(`/dashboard/mobile-topup-international/status?${statusParams.toString()}`);
    }

    return (
        <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
            <Toaster />
            <header className="flex items-center p-4 bg-[#0e1a64] text-white">
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard/mobile-topup-international">
                        <ChevronLeft className="h-8 w-8 text-white" />
                    </Link>
                </Button>
                <h1 className="text-xl font-bold text-center flex-grow -ml-10">
                    Confirm Top-Up
                </h1>
                <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => router.push('/dashboard')}>
                    <Home className="h-6 w-6 text-white" />
                </Button>
            </header>
            
            <div className="flex-grow p-4 space-y-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Top-Up Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Mobile Number</span>
                            <span className="font-semibold">{mobileNumber}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Operator</span>
                            <span className="font-semibold">{operator}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Plan</span>
                            <span className="font-semibold">{planName}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Validity</span>
                            <span className="font-semibold">{validity}</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Payment Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Plan Price</span>
                            <span className="font-semibold">AED {price.toFixed(2)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Fee</span>
                            <span className="font-semibold">AED {TRANSACTION_FEE.toFixed(2)}</span>
                        </div>
                        <Separator />
                         <div className="flex justify-between font-bold text-lg">
                            <span>Total Payment</span>
                            <span>AED {totalAmount.toFixed(2)}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="p-4 mt-auto border-t bg-white">
                <Button onClick={handleConfirm} size="lg" className="w-full">
                    Confirm & Pay
                </Button>
            </div>
        </div>
    );
}

export default function MobileTopupInternationalConfirmationPage() {
    return (
        <main className="flex justify-center bg-gray-100">
           <Suspense fallback={<div>Loading...</div>}>
                <ConfirmationContent />
           </Suspense>
        </main>
    )
}
