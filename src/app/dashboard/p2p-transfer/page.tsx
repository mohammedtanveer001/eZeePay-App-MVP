
'use client';

import { useState, useEffect, Suspense, MouseEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, UserCheck, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import { Toaster } from '@/components/ui/toaster';
import { AnimatePresence, motion } from 'framer-motion';


const TRANSACTION_FEE = 1.05;

export type P2PReceiver = {
    name: string;
    mobileNumber: string;
};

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
    const [step, setStep] = useState(1);
    const [amount, setAmount] = useState('50.00');
    const [mobileNumber, setMobileNumber] = useState('');
    const [mobileError, setMobileError] = useState('');
    const [verifiedReceiver, setVerifiedReceiver] = useState<P2PReceiver | null>(null);
    const [isVerifying, setIsVerifying] = useState(false);
    
    const router = useRouter();
    const { toast } = useToast();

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
        const numericValue = value.replace(/[^0-9]/g, '');
        setVerifiedReceiver(null);
        setMobileNumber(numericValue);
        if (mobileError) {
            setMobileError('');
        }
    }

    const handleVerify = () => {
        if (mobileNumber.length !== 9) {
            setMobileError('Please enter a valid 9-digit mobile number.');
            return;
        }
        setMobileError('');
        setIsVerifying(true);
        setTimeout(() => {
            // Mock finding a user
            const mockReceiver: P2PReceiver = {
                name: 'John Doe', // A generic name for the prototype
                mobileNumber: `+971${mobileNumber}`,
            };
            setVerifiedReceiver(mockReceiver);
            setStep(2); // Move to amount entry step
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
                            <CardTitle>Send to</CardTitle>
                            <CardDescription>Enter receiver's registered mobile number</CardDescription>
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
                                        readOnly={step === 2}
                                    />
                                </div>
                                {mobileError && <p className="text-red-500 text-xs px-1 pt-1">{mobileError}</p>}
                            </div>

                            <AnimatePresence>
                            {step === 1 && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                >
                                    <Button onClick={handleVerify} disabled={isVerifying || !mobileNumber} className="w-full">
                                        {isVerifying ? 'Verifying...' : 'Verify Receiver'}
                                    </Button>
                                </motion.div>
                            )}
                            </AnimatePresence>
                            
                            {verifiedReceiver && step === 2 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="p-4 bg-green-50 border border-green-200 rounded-lg text-center"
                                >
                                    <UserCheck className="h-8 w-8 text-green-600 mx-auto mb-2" />
                                    <p className="text-sm text-muted-foreground">Receiver Verified</p>
                                    <p className="font-bold text-lg text-green-700">{maskName(verifiedReceiver.name)}</p>
                                     <Button variant="link" size="sm" className="text-xs h-auto p-0 mt-1" onClick={() => { setStep(1); setVerifiedReceiver(null); }}>Change Number</Button>
                                </motion.div>
                            )}
                        </CardContent>
                    </Card>

                    <AnimatePresence>
                    {step === 2 && verifiedReceiver && (
                         <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                         >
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
                        </motion.div>
                    )}
                    </AnimatePresence>

                </div>

                <AnimatePresence>
                {step === 2 && (
                <motion.div
                    className="fixed bottom-20 left-0 right-0 max-w-sm mx-auto p-4 border-t bg-white"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                    <Button onClick={handleContinue} size="lg" className="w-full bg-[#00bf63] hover:bg-[#00bf63]/90 text-white" disabled={!verifiedReceiver || !amount || parseFloat(amount) <= 0}>
                         <Send className="mr-2 h-5 w-5" />
                        Continue
                    </Button>
                </motion.div>
                )}
                </AnimatePresence>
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
