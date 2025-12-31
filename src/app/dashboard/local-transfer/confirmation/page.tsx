'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { transactions as defaultTransactions, Transaction } from '@/lib/transactions';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

const TRANSACTION_FEE = 10;

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="21" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);


function ConfirmationContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { toast } = useToast();

    const amount = parseFloat(searchParams.get('amount') || '0');
    const receiverName = searchParams.get('receiverName');
    const receiverIban = searchParams.get('receiverIban');
    const bankName = searchParams.get('bankName');

    const totalAmount = amount + TRANSACTION_FEE;

    const handleSend = () => {
        const currentBalance = parseFloat(sessionStorage.getItem('accountBalance') || '0');
        
        if (currentBalance < totalAmount) {
            toast({ variant: 'destructive', title: 'Insufficient Funds', description: 'You do not have enough balance to complete this transfer.'});
            return;
        }

        const newBalance = currentBalance - totalAmount;
        sessionStorage.setItem('accountBalance', String(newBalance));

        const storedTransactions = sessionStorage.getItem('transactions');
        const currentTransactions: Transaction[] = storedTransactions ? JSON.parse(storedTransactions) : defaultTransactions;

        const txnRef = `EZL${Date.now()}`;

        const newTransaction: Transaction = {
            id: txnRef,
            icon: 'LocalTransfer',
            description: 'Local Transfer',
            subDescription: `To ${receiverName}`,
            amount: `- AED ${totalAmount.toFixed(2)}`,
            time: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' '),
            status: 'Completed',
            from: 'Main Account (**** 1234)',
            to: receiverName || '',
            fee: `AED ${TRANSACTION_FEE.toFixed(2)}`,
        };

        const updatedTransactions = [newTransaction, ...currentTransactions];
        sessionStorage.setItem('transactions', JSON.stringify(updatedTransactions));

        // Note: Logic to save receiver can be added here if needed for future use
        // For now, it's just used for this transaction
        
        const statusParams = new URLSearchParams({
            txnRef,
            receiverName: receiverName || '',
            amount: amount.toFixed(2),
        });
        router.push(`/dashboard/local-transfer/status?${statusParams.toString()}`);
    }

    return (
        <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
            <Toaster />
            <header className="flex items-center p-4 bg-[#0e1a64] text-white">
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard/local-transfer/add-receiver">
                        <ChevronLeft className="h-8 w-8 text-white" />
                    </Link>
                </Button>
                <h1 className="text-xl font-bold text-center flex-grow -ml-10">
                    Confirm Transfer
                </h1>
                 <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => router.push('/dashboard')}>
                    <Home className="h-6 w-6 text-white" />
                </Button>
            </header>
            
            <div className="flex-grow p-4 space-y-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Receiver Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="font-bold">{receiverName}</p>
                        <p className="text-sm text-muted-foreground">{bankName}</p>
                        <p className="text-sm text-muted-foreground">IBAN: {receiverIban}</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Transfer Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">You send</span>
                            <div className="flex items-center gap-2">
                               <UaeFlagIcon />
                               <span className="font-bold">AED {amount.toFixed(2)}</span>
                            </div>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Fee</span>
                            <span className="font-semibold">AED {TRANSACTION_FEE.toFixed(2)}</span>
                        </div>
                        <Separator />
                         <div className="flex justify-between font-bold text-lg">
                            <span>You pay</span>
                            <span>AED {totalAmount.toFixed(2)}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="p-4 mt-auto border-t bg-white">
                <Button onClick={handleSend} size="lg" className="w-full bg-[#00bf63] text-white text-lg font-bold hover:bg-[#00bf63]/90 h-12">
                    Confirm & Send
                </Button>
                 <p className="text-xs text-muted-foreground mt-2 text-center">
                    By confirming, you agree to the terms and conditions.
                </p>
            </div>
        </div>
    );
}


export default function ConfirmationPage() {
    return (
        <main className="flex justify-center bg-gray-100">
           <Suspense fallback={<div>Loading...</div>}>
                <ConfirmationContent />
           </Suspense>
        </main>
    )
}
