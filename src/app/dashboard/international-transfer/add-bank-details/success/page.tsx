'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

function SuccessContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const fullName = searchParams.get('fullName');
    const accountNumber = searchParams.get('accountNumber');
    const ifscCode = searchParams.get('ifscCode');

    const handleContinue = () => {
        // In a real app, you'd likely use a global state for transfer amount.
        // For now, we'll use some default values.
        const defaultTransferParams = new URLSearchParams({
            sendAmount: '1000.00',
            receiveAmount: '24500.00',
            exchangeRate: '24.5',
            fee: '15.00',
            beneficiaryName: fullName || 'N/A',
            beneficiaryDetails: `A/c # ${accountNumber?.slice(-4)}`,
            deliveryMethod: 'bank',
        });

        router.push(`/dashboard/international-transfer/confirmation?${defaultTransferParams.toString()}`);
    }

    return (
        <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
            <header className="flex items-center p-4 bg-[#0e1a64] text-white">
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard/international-transfer">
                        <ChevronLeft className="h-8 w-8 text-white" />
                    </Link>
                </Button>
                <h1 className="text-xl font-bold text-center flex-grow -ml-10">
                    Beneficiary Added
                </h1>
            </header>

            <div className="flex-grow p-6 flex flex-col justify-center items-center text-center">
                <CheckCircle className="h-20 w-20 text-green-500 mb-4" />
                <h2 className="text-2xl font-bold">Beneficiary Added!</h2>
                <p className="text-muted-foreground mt-2 mb-8">The new receiver has been successfully added to your list.</p>
                
                <Card className="w-full text-left">
                    <CardHeader>
                        <CardTitle>Beneficiary Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Full Name</span>
                            <span className="font-semibold">{fullName}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Account Number</span>
                            <span className="font-semibold">**** {accountNumber?.slice(-4)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">IFSC Code</span>
                            <span className="font-semibold">{ifscCode}</span>
                        </div>
                    </CardContent>
                </Card>

                <Button onClick={handleContinue} className="mt-8 w-full">
                    Continue
                </Button>
            </div>
        </div>
    );
}


export default function AddSuccessPage() {
    return (
        <main className="flex justify-center bg-gray-100">
           <Suspense fallback={<div>Loading...</div>}>
                <SuccessContent />
           </Suspense>
        </main>
    )
}
