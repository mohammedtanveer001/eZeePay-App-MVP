'use client';

import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function EidSuccessPage() {
    const router = useRouter();

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col items-center justify-center text-center p-6">
                <CheckCircle2 className="h-24 w-24 text-green-500 mb-6" />
                <h1 className="text-2xl font-bold text-gray-800">Verification Submitted</h1>
                <p className="text-muted-foreground mt-2 mb-8">
                    Your new Emirates ID has been submitted for verification. We will notify you once it's approved.
                </p>

                <Card className="w-full bg-gray-50">
                    <CardContent className="p-4">
                        <p className="text-sm text-muted-foreground">Next Steps</p>
                        <p className="text-base font-semibold text-primary">You will receive an update within 24 hours.</p>
                    </CardContent>
                </Card>

                <div className="mt-auto w-full pt-8">
                    <Button size="lg" className="w-full" onClick={() => router.push('/dashboard/settings/profile')}>
                        Back to Profile
                    </Button>
                </div>
            </div>
        </main>
    );
}
