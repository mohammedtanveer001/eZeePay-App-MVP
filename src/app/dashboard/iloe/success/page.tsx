'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

function SuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const planName = searchParams.get('planName');
    const price = searchParams.get('price');

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col items-center justify-center text-center p-6">
                <CheckCircle className="h-24 w-24 text-green-500 mb-6" />
                <h1 className="text-2xl font-bold text-gray-800">Subscription Successful!</h1>
                <p className="text-muted-foreground mt-2 mb-8">You are now subscribed to the ILOE insurance scheme.</p>

                <Card className="w-full bg-gray-50">
                    <CardContent className="p-4 space-y-2">
                         <p className="text-sm text-muted-foreground">Plan Details</p>
                        <p className="text-lg font-bold text-primary">{planName}</p>
                        <p className="text-sm text-muted-foreground">Amount Paid: <span className="font-bold text-primary">AED {price}</span></p>
                    </CardContent>
                </Card>

                <div className="mt-auto w-full pt-8">
                    <Button size="lg" className="w-full" onClick={() => router.push('/dashboard')}>
                        Back to Dashboard
                    </Button>
                </div>
            </div>
        </main>
    );
}

export default function IloeSuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SuccessContent />
        </Suspense>
    );
}