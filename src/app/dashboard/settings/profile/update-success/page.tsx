
'use client';

import { useRouter } from 'next/navigation';
import { CheckCircle2, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function UpdateSuccessPage() {
    const router = useRouter();

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col items-center justify-center text-center p-6">
                <Smartphone className="h-16 w-16 text-primary mb-4" />
                <CheckCircle2 className="h-24 w-24 text-green-500 mb-6" />
                <h1 className="text-2xl font-bold text-gray-800">Mobile Number Updated!</h1>
                <p className="text-muted-foreground mt-2 mb-8">
                    Your registered mobile number has been successfully changed.
                </p>

                <div className="mt-auto w-full pt-8">
                    <Button size="lg" className="w-full" onClick={() => router.push('/dashboard/settings/profile')}>
                        Done
                    </Button>
                </div>
            </div>
        </main>
    );
}
