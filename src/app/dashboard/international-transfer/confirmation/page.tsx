'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { transactions as defaultTransactions, Transaction } from '@/lib/transactions';
import { Toaster } from '@/components/ui/toaster';

const IndiaFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="21" viewBox="0 0 9 6" className="rounded-sm">
        <rect width="9" height="2" fill="#FF9933"/>
        <rect width="9" height="2" y="2" fill="#FFFFFF"/>
        <rect width="9" height="2" y="4" fill="#138808"/>
        <circle cx="4.5" cy="3" r="0.8" fill="#000080"/>
    </svg>
);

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

    const sendAmount = parseFloat(searchParams.get('sendAmount') || '0');
    const receiveAmount = parseFloat(searchParams.get('receiveAmount') || '0');
    const fee = parseFloat(searchParams.get('fee') || '0');
    const exchangeRate = searchParams.get('exchangeRate');
    const beneficiaryName = searchParams.get('beneficiaryName');
    const beneficiaryDetails = searchParams.get('beneficiaryDetails');
    const deliveryMethod = searchParams.get('deliveryMethod');

    const totalAmount = sendAmount + fee;

    const handleSend = () => {
        const currentBalance = parseFloat(sessionStorage.getItem('accountBalance') || '0');
        const newBalance = currentBalance - totalAmount;
        sessionStorage.setItem('accountBalance', String(newBalance));

        const storedTransactions = sessionStorage.getItem('transactions');
        const currentTransactions: Transaction[] = storedTransactions ? JSON.parse(storedTransactions) : defaultTransactions;
        
        const txnRef = `EZ${Date.now()}`;

        const newTransaction: Transaction = {
            id: txnRef,
            icon: 'MoneyTransfer',
            description: 'International Transfer',
            subDescription: `To ${beneficiaryName}`,
            amount: `- AED ${sendAmount.toFixed(2)}`,
            time: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' '),
            status: 'Completed',
            from: 'Main Account (**** 1234)',
            to: beneficiaryName || '',
            fee: `AED ${fee.toFixed(2)}`,
        };

        const updatedTransactions = [newTransaction, ...currentTransactions];
        sessionStorage.setItem('transactions', JSON.stringify(updatedTransactions));

        
        // Add beneficiary to the list to be picked up by the transfer page
        const newBeneficiaryParams = new URLSearchParams(searchParams.toString());
        newBeneficiaryParams.set('fromConfirmation', 'true');
        
        const beneficiaries = JSON.parse(sessionStorage.getItem('beneficiaries') || '[]');
        const newBeneficiary = {
            name: beneficiaryName,
            details: beneficiaryDetails,
            type: deliveryMethod,
            ifsc: searchParams.get('newBeneficiaryIfsc'),
        };
        const beneficiaryExists = beneficiaries.some((b: any) => b.details === newBeneficiary.details);

        if (!beneficiaryExists) {
            const updatedBeneficiaries = [...beneficiaries, newBeneficiary];
            sessionStorage.setItem('beneficiaries', JSON.stringify(updatedBeneficiaries));
        }

        const statusParams = new URLSearchParams({
            txnRef,
            beneficiaryName: beneficiaryName || '',
            receiveAmount: receiveAmount.toFixed(2),
        });
        router.push(`/dashboard/international-transfer/status?${statusParams.toString()}`);
    }

    return (
        <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
            <Toaster/>
            <header className="flex items-center p-4 bg-[#0e1a64] text-white">
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard/international-transfer">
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
                        <p className="font-bold">{beneficiaryName}</p>
                        <p className="text-sm text-muted-foreground">{beneficiaryDetails}</p>
                        <p className="text-sm text-muted-foreground capitalize">{deliveryMethod} Transfer</p>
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
                               <span className="font-bold">AED {sendAmount.toFixed(2)}</span>
                            </div>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Exchange rate</span>
                            <span className="font-semibold">1 AED = {exchangeRate} INR</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Fee</span>
                            <span className="font-semibold">AED {fee.toFixed(2)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Receiver gets</span>
                             <div className="flex items-center gap-2">
                                <IndiaFlagIcon />
                                <span className="font-bold">INR {receiveAmount.toFixed(2)}</span>
                            </div>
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
                        <Rocket className="ml-2 h-5 w-5" />
                    </div>
                </Button>
                 <p className="text-xs text-muted-foreground mt-2 text-center">
                    By clicking send, you agree to the terms and conditions.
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
