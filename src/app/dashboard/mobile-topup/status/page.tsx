
'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

function StatusContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { toast } = useToast();

    const txnRef = searchParams.get('txnRef');
    const mobileNumber = searchParams.get('mobileNumber');
    const planName = searchParams.get('planName');
    const price = searchParams.get('price');

    const copyToClipboard = () => {
        if (txnRef) {
            navigator.clipboard.writeText(txnRef);
            toast({ title: "Copied!", description: "Transaction reference copied to clipboard." });
        }
    }

    return (
        <div className="w-full max-w-sm min-h-screen bg-gray-50 flex flex-col">
            <div className="p-8 bg-green-500 text-white text-center">
                <CheckCircle className="h-16 w-16 mx-auto mb-4" />
                <h1 className="text-2xl font-bold">Top-Up Successful!</h1>
                <p className="mt-2 text-lg">
                    <span className="font-bold">AED {price}</span> has been recharged for <span className="font-bold">{mobileNumber}</span>.
                </p>
            </div>
            
            <div className="flex-grow p-4 space-y-4">
                <Card>
                    <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-muted-foreground">Transaction Reference</p>
                                <p className="font-mono font-bold text-lg">{txnRef}</p>
                            </div>
                            <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                                <Copy className="h-6 w-6 text-gray-500" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4 space-y-2 text-sm">
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Plan</span>
                            <span className="font-semibold">{planName}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="p-4 mt-auto border-t bg-white">
                <Button onClick={() => router.push('/dashboard')} size="lg" className="w-full">
                    Done
                </Button>
            </div>
        </div>
    );
}

export default function StatusPage() {
    return (
        <main className="flex justify-center">
           <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
                <StatusContent />
           </Suspense>
        </main>
    )
}
