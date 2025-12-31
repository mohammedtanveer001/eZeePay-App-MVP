'use client';

import { useState, useEffect, MouseEvent, Suspense } from 'react';
import Link from 'next/link';
import { ChevronLeft, Plus, Rocket, Trash2, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { AlertDialogTrigger } from '@radix-ui/react-alert-dialog';
import { Toaster } from '@/components/ui/toaster';


const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="21" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);
  
const IndiaFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="21" viewBox="0 0 9 6" className="rounded-sm">
        <rect width="9" height="2" fill="#FF9933"/>
        <rect width="9" height="2" y="2" fill="#FFFFFF"/>
        <rect width="9" height="2" y="4" fill="#138808"/>
        <circle cx="4.5" cy="3" r="0.8" fill="#000080"/>
    </svg>
);

const EXCHANGE_RATE = 24.5;
const TRANSACTION_FEE = 15; // AED
const MIN_SEND_AMOUNT_AED = 10;

type DeliveryMethod = 'bank' | 'upi' | 'cash';
export type Beneficiary = {
    name: string;
    details: string;
    type: DeliveryMethod;
    ifsc?: string;
};

function InternationalTransferContent() {
    const [sendAmount, setSendAmount] = useState('1000.00');
    const [receiveAmount, setReceiveAmount] = useState('24500.00');
    const [sendAmountError, setSendAmountError] = useState('');
    const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('bank');

    const router = useRouter();

    const formatAmount = (num: number) => {
        if (isNaN(num) || num < 0) return '0.00';
        return num.toFixed(2);
    }
    
    const handleSendAmountChange = (value: string) => {
        setSendAmount(value);

        const amount = parseFloat(value);

        if (value && amount > 0 && amount < MIN_SEND_AMOUNT_AED) {
            setSendAmountError(`Minimum amount to send is AED ${MIN_SEND_AMOUNT_AED}.`);
        } else {
            setSendAmountError('');
        }

        if (!isNaN(amount) && amount > 0) {
            const newReceiveAmount = amount * EXCHANGE_RATE;
            setReceiveAmount(formatAmount(newReceiveAmount));
        } else {
            setReceiveAmount('0.00');
        }
    };

    const handleReceiveAmountChange = (value: string) => {
        setReceiveAmount(value);
        
        const amount = parseFloat(value);
        if (!isNaN(amount) && amount > 0) {
            const newSendAmount = amount / EXCHANGE_RATE;
             if (newSendAmount < MIN_SEND_AMOUNT_AED) {
                setSendAmountError(`Amount is less than the minimum transfer of AED ${MIN_SEND_AMOUNT_AED}.`);
            } else {
                setSendAmountError('');
            }
            setSendAmount(formatAmount(newSendAmount));
        } else {
            setSendAmount('0.00');
        }
    };

    const handleBlur = (field: 'send' | 'receive') => {
        if (field === 'send') {
            const sendValue = parseFloat(sendAmount);
            if (!isNaN(sendValue)) {
                handleSendAmountChange(formatAmount(sendValue));
            } else if (sendAmount === '') {
                handleSendAmountChange('0.00');
            }
        } else { // field === 'receive'
            const receiveValue = parseFloat(receiveAmount);
            if (!isNaN(receiveValue)){
                 handleReceiveAmountChange(formatAmount(receiveValue));
            } else if (receiveAmount === '') {
                 handleReceiveAmountChange('0.00');
            }
        }
    };

    const handleContinue = () => {
        const params = new URLSearchParams({
            sendAmount,
            receiveAmount,
            deliveryMethod,
        });

        router.push(`/dashboard/receivers?${params.toString()}`);
    }

    return (
        <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
            <Toaster />
            <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard">
                        <ChevronLeft className="h-8 w-8 text-white" />
                    </Link>
                </Button>
                <h1 className="text-xl font-bold">
                    International Transfer
                </h1>
                 <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard">
                        <Home className="h-6 w-6 text-white" />
                    </Link>
                </Button>
            </header>
            
            <div className="flex flex-col flex-grow p-4 space-y-4">
                 {/* Delivery Method Tabs */}
                 <Tabs value={deliveryMethod} onValueChange={(value) => {
                    setDeliveryMethod(value as DeliveryMethod);
                 }} className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-gray-200">
                        <TabsTrigger value="bank" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">Bank transfer</TabsTrigger>
                        <TabsTrigger value="upi" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">UPI</TabsTrigger>
                        <TabsTrigger value="cash" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">Cash pickup</TabsTrigger>
                    </TabsList>
                </Tabs>


                {/* Send Box */}
                <div className="border rounded-xl p-3 space-y-1">
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground text-sm">You send</span>
                        <div className="flex items-center gap-2">
                            <UaeFlagIcon />
                            <span className="font-semibold">AED</span>
                        </div>
                    </div>
                    <Input
                        type="number"
                        inputMode="decimal"
                        value={sendAmount}
                        onChange={(e) => handleSendAmountChange(e.target.value)}
                        onBlur={() => handleBlur('send')}
                        className="text-2xl font-bold h-10 text-right border-none focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner"
                        placeholder="0.00"
                    />
                     {sendAmountError && <p className="text-red-500 text-xs mt-1">{sendAmountError}</p>}
                </div>

                {/* Conversion Details */}
                <div className="relative flex my-2 h-8 items-center">
                    <div className="absolute left-3 top-0 bottom-0 w-px bg-gray-300"></div>
                    <div className="space-y-1 text-left text-xs relative pl-6">
                       <div className="flex items-center">
                           <div className="absolute left-[7.5px] w-2 h-2 rounded-full bg-blue-500"></div>
                           <p className="text-muted-foreground ml-2">1 AED = {EXCHANGE_RATE.toFixed(2)} INR</p>
                       </div>
                       <div className="flex items-center">
                           <div className="absolute left-[7.5px] w-2 h-2 rounded-full bg-red-500"></div>
                           <p className="text-muted-foreground ml-2">Fee: {TRANSACTION_FEE.toFixed(2)} AED</p>
                       </div>
                    </div>
                </div>
                
                {/* Receive Box */}
                 <div className="border rounded-xl p-3 space-y-1">
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground text-sm">Receiver gets</span>
                        <div className="flex items-center gap-2">
                            <IndiaFlagIcon />
                            <span className="font-semibold">INR</span>
                        </div>
                    </div>
                    <Input
                        type="number"
                        inputMode="decimal"
                        value={receiveAmount}
                        onChange={(e) => handleReceiveAmountChange(e.target.value)}
                        onBlur={() => handleBlur('receive')}
                        className="text-2xl font-bold h-10 text-right border-none focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner"
                        placeholder="0.00"
                    />
                </div>

                <div className="pt-4 text-center mt-auto">
                    <Button 
                        onClick={handleContinue}
                        size="lg" 
                        className="w-full bg-[#00bf63] text-white text-lg font-bold hover:bg-[#00bf63]/90 h-12"
                        disabled={!!sendAmountError || parseFloat(sendAmount) <= 0}
                    >
                        <div className="flex items-center justify-center">
                            Continue
                            <Rocket className="ml-2 h-5 w-5" />
                        </div>
                    </Button>
                    <div className="flex items-center justify-center gap-2 mt-2">
                        <p className="text-xs text-muted-foreground">
                            Powered by
                        </p>
                        <div className="bg-black text-blue-500 text-xs font-bold px-2 py-1 rounded-md">
                            ABC
                        </div>
                    </div>
                </div>
            </div>
            <BottomNavBar />
        </div>
    );
}


export default function InternationalTransferPage() {
    return (
        <main className="flex justify-center bg-gray-100">
            <Suspense fallback={<div>Loading...</div>}>
                <InternationalTransferContent />
            </Suspense>
        </main>
    );
}
