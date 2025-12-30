'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const EXCHANGE_RATE = 24.5;
const TRANSACTION_FEE = 15;

function SuccessContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const fullName = searchParams.get('fullName');
    const accountNumber = searchParams.get('accountNumber');
    const ifscCode = searchParams.get('ifscCode');
    const sendAmount = searchParams.get('sendAmount');
    const receiveAmount = searchParams.get('receiveAmount');
    
    const handleContinue = () => {
        const params = new URLSearchParams({
            newBeneficiaryName: fullName || '',
            newBeneficiaryDetails: `A/c # ${accountNumber}`,
            newBeneficiaryType: 'bank',
            newBeneficiaryIfsc: ifscCode || '',
            fromSuccess: 'true',
            sendAmount: sendAmount || '0',
            receiveAmount: receiveAmount || '0',
            exchangeRate: EXCHANGE_RATE.toString(),
            fee: TRANSACTION_FEE.toString(),
            beneficiaryName: fullName || '',
            beneficiaryDetails: `A/c # ${accountNumber}`,
            deliveryMethod: 'bank'
        });

        router.push(`/dashboard/international-transfer/confirmation?${params.toString()}`);
    }
    
    useEffect(() => {
        const timer = setTimeout(() => {
            handleContinue();
        }, 5000); // Increased timeout to allow user interaction
        return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
            <header className="flex items-center justify-center p-4 bg-[#0e1a64] text-white relative">
                <h1 className="text-xl font-bold text-center">
                    Beneficiary Added
                </h1>
                <Button variant="ghost" size="icon" className="absolute right-2 h-10 w-10" onClick={() => router.push('/dashboard')}>
                    <Home className="h-6 w-6 text-white" />
                </Button>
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

                <div className="mt-8 w-full space-y-2">
                    <Button onClick={handleContinue} className="w-full" size="lg">
                        Continue to Transfer
                    </Button>
                     <Button onClick={() => router.push('/dashboard')} className="w-full" variant="outline" size="lg">
                        Go to Home
                    </Button>
                </div>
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
