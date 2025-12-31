
'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { transactions as defaultTransactions, Transaction } from '@/lib/transactions';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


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


function ConfirmationContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { toast } = useToast();

    const amount = parseFloat(searchParams.get('amount') || '0');
    const fee = parseFloat(searchParams.get('fee') || '0');
    const receiverName = searchParams.get('receiverName');
    const receiverMobile = searchParams.get('receiverMobile');

    const totalAmount = amount + fee;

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

        const txnRef = `EZP2P${Date.now()}`;

        const newTransaction: Transaction = {
            id: txnRef,
            icon: 'P2PSend',
            description: `Sent to ${receiverName}`,
            subDescription: 'eZ to eZ',
            amount: `- AED ${amount.toFixed(2)}`,
            time: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' '),
            status: 'Completed',
            from: 'Main Account (**** 1234)',
            to: `${receiverName} (${receiverMobile})`,
            fee: `AED ${fee.toFixed(2)}`,
        };

        const updatedTransactions = [newTransaction, ...currentTransactions];
        sessionStorage.setItem('transactions', JSON.stringify(updatedTransactions));
        
        const statusParams = new URLSearchParams({
            txnRef,
            receiverName: receiverName || '',
            amount: amount.toFixed(2),
        });
        router.push(`/dashboard/p2p-transfer/status?${statusParams.toString()}`);
    }

    const backParams = new URLSearchParams({
        receiverName: receiverName || '',
        receiverMobile: receiverMobile || '',
        amount: String(amount),
    })

    return (
        <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
            <Toaster />
            <header className="flex items-center p-4 bg-[#0e1a64] text-white">
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href={`/dashboard/p2p-transfer/amount?${backParams.toString()}`}>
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
                    <CardContent className="flex items-center gap-3">
                         <Avatar>
                            <AvatarImage src={`https://picsum.photos/seed/${receiverName}/40/40`} />
                            <AvatarFallback>{receiverName?.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-bold">{maskName(receiverName || '')}</p>
                            <p className="text-sm text-muted-foreground">{receiverMobile}</p>
                        </div>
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
                            <span className="font-semibold">AED {fee.toFixed(2)}</span>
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
                     <div className="flex items-center justify-center">
                        Send Money
                        <Send className="ml-2 h-5 w-5" />
                    </div>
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
