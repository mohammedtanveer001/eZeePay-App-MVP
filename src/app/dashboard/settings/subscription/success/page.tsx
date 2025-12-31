'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

function SuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const newPlanName = searchParams.get('newPlanName');
    const newPlanPrice = searchParams.get('newPlanPrice');

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col items-center justify-center text-center p-6">
                <div className="relative mb-6">
                    <Star className="h-20 w-20 text-yellow-400 fill-yellow-400" />
                    <CheckCircle2 className="absolute -bottom-2 -right-2 h-10 w-10 text-green-500 bg-white rounded-full" />
                </div>
                <h1 className="text-2xl font-bold text-gray-800">Subscription Changed!</h1>
                <p className="text-muted-foreground mt-2 mb-8">
                    Your subscription has been successfully updated.
                </p>

                <Card className="w-full bg-gray-50">
                    <CardContent className="p-4 space-y-2">
                        <p className="text-sm text-muted-foreground">Your New Plan</p>
                        <p className="text-xl font-bold text-primary">{newPlanName}</p>
                        <p className="text-sm text-muted-foreground">
                            A fee of <span className="font-bold text-primary">AED {newPlanPrice}</span> will be charged from your next salary date.
                        </p>
                    </CardContent>
                </Card>

                <div className="mt-auto w-full pt-8">
                    <Button size="lg" className="w-full" onClick={() => router.push('/dashboard')}>
                        Done
                    </Button>
                </div>
            </div>
        </main>
    );
}


export default function SubscriptionSuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SuccessContent />
        </Suspense>
    );
}
