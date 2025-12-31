'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { transactions as defaultTransactions, Transaction } from '@/lib/transactions';
import { Checkbox } from '@/components/ui/checkbox';
import { Label }from '@/components/ui/label';

function ConfirmationContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isConfirmed, setIsConfirmed] = useState(false);

    const advanceAmount = parseFloat(searchParams.get('advanceAmount') || '0');
    const fee = parseFloat(searchParams.get('fee') || '0');
    const totalDeducted = parseFloat(searchParams.get('totalDeducted') || '0');

    const handleConfirmAndProceed = () => {
        const currentBalance = parseFloat(sessionStorage.getItem('accountBalance') || '0');
        const newBalance = currentBalance + advanceAmount;
        sessionStorage.setItem('accountBalance', String(newBalance));

        const storedTransactions = sessionStorage.getItem('transactions');
        const currentTransactions: Transaction[] = storedTransactions ? JSON.parse(storedTransactions) : defaultTransactions;

        const newTransaction: Transaction = {
            id: `SA${Date.now()}`,
            icon: 'SalaryAdvance',
            description: 'Salary Advance Taken',
            subDescription: `Next salary deduction: AED ${totalDeducted.toFixed(2)}`,
            amount: `+ AED ${advanceAmount.toFixed(2)}`,
            time: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' '),
            status: 'Completed',
            from: 'eZeePay Credit',
            to: 'Main Account (**** 1234)',
            fee: `AED ${fee.toFixed(2)}`,
        };

        const updatedTransactions = [newTransaction, ...currentTransactions];
        sessionStorage.setItem('transactions', JSON.stringify(updatedTransactions));
        
        const params = new URLSearchParams({
            advanceAmount: advanceAmount.toFixed(2),
        });
        router.push(`/dashboard/salary-advance/success?${params.toString()}`);
    }

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/salary-advance">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Confirm Salary Advance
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
                           <CardTitle className="text-lg">Please confirm the details below</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Amount to be credited</span>
                                <span className="font-semibold">AED {advanceAmount.toFixed(2)}</span>
                            </div>
                             <div className="flex justify-between">
                                <span className="text-muted-foreground">Fee</span>
                                <span className="font-semibold">AED {fee.toFixed(2)}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-base">
                                <span>Total to be deducted</span>
                                <span className="font-semibold">AED {totalDeducted.toFixed(2)}</span>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-blue-50 border-blue-200">
                        <CardContent className="p-4">
                           <div className="flex items-start space-x-3">
                                <Checkbox id="terms" checked={isConfirmed} onCheckedChange={(checked) => setIsConfirmed(checked as boolean)} className="mt-1" />
                                <Label htmlFor="terms" className="text-xs text-blue-800">
                                   By confirming, you agree that <span className="font-bold">AED {totalDeducted.toFixed(2)}</span> will be automatically deducted from your next salary payment.
                                </Label>
                           </div>
                        </CardContent>
                    </Card>
                </div>
                
                 <div className="p-4 mt-auto border-t bg-white">
                    <Button size="lg" className="w-full" onClick={handleConfirmAndProceed} disabled={!isConfirmed}>
                        Confirm
                    </Button>
                </div>
            </div>
        </main>
    );
}

export default function SalaryAdvanceConfirmationPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ConfirmationContent />
        </Suspense>
    );
}
