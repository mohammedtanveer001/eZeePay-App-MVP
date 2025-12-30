'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle, Loader, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const StatusItem = ({ isCompleted, isCurrent, title, description }: { isCompleted: boolean; isCurrent: boolean; title: string; description: string }) => (
    <div className="flex gap-4">
        <div className="flex flex-col items-center">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center ${isCompleted || isCurrent ? 'bg-green-500' : 'bg-gray-300'}`}>
                {isCompleted ? <CheckCircle className="h-6 w-6 text-white" /> : <div className={`h-4 w-4 rounded-full ${isCurrent ? 'bg-white animate-ping' : 'bg-gray-400'}`}></div>}
            </div>
            <div className="w-0.5 flex-grow bg-gray-300"></div>
        </div>
        <div className={`pb-8 ${isCurrent ? 'font-bold' : ''}`}>
            <p className="text-md text-gray-900">{title}</p>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
    </div>
);


function StatusContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { toast } = useToast();

    const txnRef = searchParams.get('txnRef');
    const beneficiaryName = searchParams.get('beneficiaryName');
    const receiveAmount = searchParams.get('receiveAmount');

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
                <h1 className="text-2xl font-bold">Transfer Initiated!</h1>
                <p className="mt-2 text-lg">
                    Your transfer of <span className="font-bold">INR {receiveAmount}</span> to <span className="font-bold">{beneficiaryName}</span> is on its way.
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
                    <CardContent className="p-6">
                        <div>
                            <StatusItem isCompleted={true} isCurrent={false} title="Transfer Initiated" description="We've received your request." />
                            <StatusItem isCompleted={false} isCurrent={true} title="In Progress" description="Your money is being processed." />
                            <StatusItem isCompleted={false} isCurrent={false} title="Transfer Complete" description="The money is in the account." />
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
