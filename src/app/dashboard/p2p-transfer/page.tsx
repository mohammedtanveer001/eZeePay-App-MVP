'use client';

import { useState, useEffect, Suspense, MouseEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import { Toaster } from '@/components/ui/toaster';


const TRANSACTION_FEE = 1.05;

export type P2PReceiver = {
    name: string;
    mobileNumber: string;
    avatarUrl?: string;
};

const defaultP2PReceivers: P2PReceiver[] = [
    { name: 'Ahmed', mobileNumber: '+971501234567', avatarUrl: 'https://picsum.photos/seed/2/40/40' },
    { name: 'Fatima', mobileNumber: '+971559876543', avatarUrl: 'https://picsum.photos/seed/3/40/40' },
    { name: 'Mohammed', mobileNumber: '+971521234567', avatarUrl: 'https://picsum.photos/seed/4/40/40' },
];

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="21" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);

function maskName(name: string): string {
    if (name.length <= 2) {
        return `${name.charAt(0)}...`;
    }
    return `${name.charAt(0)}...${name.charAt(name.length - 1)}`;
}


function P2PTransferContent() {
    const [amount, setAmount] = useState('50.00');
    const [receivers, setReceivers] = useState<P2PReceiver[]>([]);
    const [mobileNumber, setMobileNumber] = useState('');
    const [verifiedReceiver, setVerifiedReceiver] = useState<P2PReceiver | null>(null);
    const [isVerifying, setIsVerifying] = useState(false);
    
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();

    useEffect(() => {
        const stored = sessionStorage.getItem('p2pReceivers');
        if (stored) {
            setReceivers(JSON.parse(stored));
        } else {
            sessionStorage.setItem('p2pReceivers', JSON.stringify(defaultP2PReceivers));
            setReceivers(defaultP2PReceivers);
        }
    }, []);

    const total = parseFloat(amount || '0') + TRANSACTION_FEE;

    const handleContinue = () => {
        if (!verifiedReceiver) {
            toast({
                variant: 'destructive',
                title: 'Receiver Not Verified',
                description: 'Please verify the receiver\'s mobile number.',
            });
            return;
        }
        if (!amount || parseFloat(amount) <= 0) {
            toast({
                variant: 'destructive',
                title: 'Invalid Amount',
                description: 'Please enter a valid amount to send.',
            });
            return;
        }

        const params = new URLSearchParams({
            amount,
            receiverName: verifiedReceiver.name,
            receiverMobile: verifiedReceiver.mobileNumber,
            fee: TRANSACTION_FEE.toFixed(2),
        });

        router.push(`/dashboard/p2p-transfer/confirmation?${params.toString()}`);
    }

    const handleAmountChange = (value: string) => {
        setAmount(value);
    }
    
    const handleMobileChange = (value: string) => {
        setVerifiedReceiver(null);
        setMobileNumber(value);
    }

    const handleVerify = () => {
        if (mobileNumber.length !== 9) {
            toast({ variant: 'destructive', title: 'Invalid Number', description: 'Please enter a valid 9-digit mobile number.'});
            return;
        }
        
        setIsVerifying(true);
        setTimeout(() => {
            const fullMobile = `+971${mobileNumber}`;
            const foundReceiver = receivers.find(r => r.mobileNumber === fullMobile);

            if (foundReceiver) {
                setVerifiedReceiver(foundReceiver);
            } else {
                setVerifiedReceiver(null);
                toast({ variant: 'destructive', title: 'Receiver Not Found', description: 'This mobile number is not registered with eZeePay.'});
            }
            setIsVerifying(false);
        }, 1000);
    }


    const handleBlur = () => {
        const value = parseFloat(amount);
        if (!isNaN(value)) {
            setAmount(value.toFixed(2));
        } else if (amount === '') {
            setAmount('0.00');
        }
    }

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/all-features">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        eZ to eZ Transfer
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 space-y-4 overflow-y-auto pb-36">
                    <Card>
                        <CardHeader>
                            <CardTitle>Enter Amount</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <div className="relative">
                               <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                    <UaeFlagIcon />
                                    <span className="font-bold text-lg">AED</span>
                               </div>
                                <Input 
                                    type="number"
                                    inputMode="decimal"
                                    value={amount}
                                    onChange={(e) => handleAmountChange(e.target.value)}
                                    onBlur={handleBlur}
                                    className="h-20 text-4xl font-bold text-right pr-4 no-spinner"
                                    placeholder="0.00"
                                />
                           </div>
                           <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Transfer fee</span>
                                    <span className="font-medium">AED {TRANSACTION_FEE.toFixed(2)}</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-bold text-base">
                                    <span>You will pay</span>
                                    <span>AED {total.toFixed(2)}</span>
                                </div>
                           </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Send to</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-2 border rounded-md px-3 h-12 bg-gray-100">
                                        <UaeFlagIcon />
                                        <span className="font-bold">+971</span>
                                    </div>
                                    <Input 
                                        id="mobile" 
                                        type="tel" 
                                        placeholder="5X XXX XXXX"
                                        className="h-12 text-lg"
                                        value={mobileNumber}
                                        onChange={(e) => handleMobileChange(e.target.value)}
                                        maxLength={9}
                                    />
                                </div>
                            </div>
                            <Button onClick={handleVerify} disabled={isVerifying || !mobileNumber} className="w-full">
                                {isVerifying ? 'Verifying...' : 'Verify Receiver'}
                            </Button>
                            {verifiedReceiver && (
                                <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                                    <UserCheck className="h-8 w-8 text-green-600 mx-auto mb-2" />
                                    <p className="text-sm text-muted-foreground">Is this the correct person?</p>
                                    <p className="font-bold text-lg text-green-700">{maskName(verifiedReceiver.name)}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="fixed bottom-20 left-0 right-0 max-w-sm mx-auto p-4 border-t bg-white">
                    <Button onClick={handleContinue} size="lg" className="w-full" disabled={!verifiedReceiver || !amount || parseFloat(amount) <= 0}>
                        Continue
                    </Button>
                </div>
                 <BottomNavBar />
            </div>
        </main>
    );
}

export default function P2PTransferPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <P2PTransferContent />
        </Suspense>
    );
}
