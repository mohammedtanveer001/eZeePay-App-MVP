
'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

function SuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const advanceAmount = searchParams.get('advanceAmount') || '0';

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col items-center justify-center text-center p-6">
                <CheckCircle className="h-24 w-24 text-green-500 mb-6" />
                <h1 className="text-2xl font-bold text-gray-800">Successfully Credited!</h1>
                <p className="text-muted-foreground mt-2 mb-8">Your salary advance amount is now added to your account balance.</p>

                <Card className="w-full bg-gray-50">
                    <CardContent className="p-4">
                        <p className="text-sm text-muted-foreground">Amount Credited</p>
                        <p className="text-3xl font-bold text-primary">AED {parseFloat(advanceAmount).toFixed(2)}</p>
                    </CardContent>
                </Card>

                <div className="mt-auto w-full pt-8">
                    <Button size="lg" className="w-full" onClick={() => router.push('/dashboard')}>
                        Check Balance
                    </Button>
                </div>
            </div>
        </main>
    );
}

export default function SalaryAdvanceSuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SuccessContent />
        </Suspense>
    );
}
