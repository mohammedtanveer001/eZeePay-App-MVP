'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { transactions as defaultTransactions, Transaction } from '@/lib/transactions';
import { Checkbox } from '@/components/ui/checkbox';
import { Label }from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

function ConfirmationContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isConfirmed, setIsConfirmed] = useState(false);
    const { toast } = useToast();

    const planId = searchParams.get('planId');
    const planName = searchParams.get('planName');
    const frequencyName = searchParams.get('frequencyName');
    const autoRenew = searchParams.get('autoRenew') === 'true';
    const price = parseFloat(searchParams.get('price') || '0');

    const handleConfirmAndProceed = () => {
        const currentBalance = parseFloat(sessionStorage.getItem('accountBalance') || '0');
        
        if (currentBalance < price) {
            toast({
                variant: 'destructive',
                title: 'Insufficient Funds',
                description: 'You do not have enough funds to subscribe.',
            });
            return;
        }

        const newBalance = currentBalance - price;
        sessionStorage.setItem('accountBalance', String(newBalance));

        const storedTransactions = sessionStorage.getItem('transactions');
        const currentTransactions: Transaction[] = storedTransactions ? JSON.parse(storedTransactions) : defaultTransactions;

        const newTransaction: Transaction = {
            id: `ILOE${Date.now()}`,
            icon: 'ILOE',
            description: 'ILOE Insurance Subscription',
            subDescription: `${planName} - ${frequencyName}`,
            amount: `- AED ${price.toFixed(2)}`,
            time: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' '),
            status: 'Completed',
            from: 'Main Account (**** 1234)',
            to: 'ILOE Authority',
            fee: 'AED 0.00',
        };

        const updatedTransactions = [newTransaction, ...currentTransactions];
        sessionStorage.setItem('transactions', JSON.stringify(updatedTransactions));
        
        const params = new URLSearchParams({
            planName: planName || '',
            price: price.toFixed(2),
        });
        router.push(`/dashboard/iloe/success?${params.toString()}`);
    }

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/iloe">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Confirm Subscription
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
                           <CardTitle className="text-lg">Review Your Subscription</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Plan</span>
                                <span className="font-semibold">{planName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Payment</span>
                                <span className="font-semibold">{frequencyName}</span>
                            </div>
                            {autoRenew && (
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Auto-renewal</span>
                                    <span className="font-semibold text-green-600">Enabled</span>
                                </div>
                            )}
                            <Separator />
                            <div className="flex justify-between font-bold text-base">
                                <span>Total Subscription Fee</span>
                                <span className="font-semibold">AED {price.toFixed(2)}</span>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-blue-50 border-blue-200">
                        <CardContent className="p-4">
                           <div className="flex items-start space-x-3">
                                <Checkbox id="terms" checked={isConfirmed} onCheckedChange={(checked) => setIsConfirmed(checked as boolean)} className="mt-1" />
                                <Label htmlFor="terms" className="text-xs text-blue-800">
                                   By confirming, you agree to the ILOE terms & conditions and authorize eZeePay to deduct <span className="font-bold">AED {price.toFixed(2)}</span> from your account.
                                </Label>
                           </div>
                        </CardContent>
                    </Card>
                </div>
                
                 <div className="p-4 mt-auto border-t bg-white">
                    <Button size="lg" className="w-full" onClick={handleConfirmAndProceed} disabled={!isConfirmed}>
                        Confirm and Pay
                    </Button>
                </div>
            </div>
        </main>
    );
}

export default function IloeConfirmationPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ConfirmationContent />
        </Suspense>
    );
}
