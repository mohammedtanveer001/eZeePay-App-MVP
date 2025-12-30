'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, Landmark, Banknote, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useToast } from '@/hooks/use-toast';

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="24" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);
  
const IndiaFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="24" viewBox="0 0 9 6" className="rounded-sm">
        <rect width="9" height="2" fill="#FF9933"/>
        <rect width="9" height="2" y="2" fill="#FFFFFF"/>
        <rect width="9" height="2" y="4" fill="#138808"/>
        <circle cx="4.5" cy="3" r="0.8" fill="#000080"/>
    </svg>
);

const EXCHANGE_RATE = 24.5;
const TRANSACTION_FEE = 15; // AED
const MIN_SEND_AMOUNT_AED = 10;

export default function InternationalTransferPage() {
    const [sendAmount, setSendAmount] = useState('1000.00');
    const [receiveAmount, setReceiveAmount] = useState('24132.50');
    const [lastEdited, setLastEdited] = useState<'send' | 'receive'>('send');
    const { toast } = useToast();

    const formatAmount = (num: number) => {
        if (isNaN(num) || num < 0) return '0.00';
        return num.toFixed(2);
    }
    
    const minReceiveAmountINR = (MIN_SEND_AMOUNT_AED - TRANSACTION_FEE) > 0 ? (MIN_SEND_AMOUNT_AED - TRANSACTION_FEE) * EXCHANGE_RATE : 0;


    const handleSendAmountChange = (value: string) => {
        setSendAmount(value);
        setLastEdited('send');

        const amount = parseFloat(value);
        if (!isNaN(amount) && amount > 0) {
            const amountAfterFee = amount - TRANSACTION_FEE;
            const newReceiveAmount = amountAfterFee > 0 ? amountAfterFee * EXCHANGE_RATE : 0;
            setReceiveAmount(formatAmount(newReceiveAmount));
        } else {
            setReceiveAmount('0.00');
        }
    };

    const handleReceiveAmountChange = (value: string) => {
        setReceiveAmount(value);
        setLastEdited('receive');

        const amount = parseFloat(value);
        if (!isNaN(amount) && amount > 0) {
            const newSendAmount = (amount / EXCHANGE_RATE) + TRANSACTION_FEE;
            setSendAmount(formatAmount(newSendAmount));
        } else {
            setSendAmount(formatAmount(TRANSACTION_FEE));
        }
    };

    const handleBlur = (field: 'send' | 'receive') => {
        if (field === 'send') {
            const sendValue = parseFloat(sendAmount);
            if (!isNaN(sendValue) && sendValue < MIN_SEND_AMOUNT_AED) {
                toast({
                    title: 'Minimum Amount',
                    description: `The minimum amount to send is AED ${MIN_SEND_AMOUNT_AED}.`,
                    variant: 'destructive',
                });
                handleSendAmountChange(formatAmount(MIN_SEND_AMOUNT_AED));
            } else {
                handleSendAmountChange(formatAmount(sendValue));
            }
        } else { // field === 'receive'
            const receiveValue = parseFloat(receiveAmount);
            const sendValue = (receiveValue / EXCHANGE_RATE) + TRANSACTION_FEE;

            if (!isNaN(sendValue) && sendValue < MIN_SEND_AMOUNT_AED) {
                 toast({
                    title: 'Minimum Amount',
                    description: `The amount is less than the minimum transfer of AED ${MIN_SEND_AMOUNT_AED}.`,
                    variant: 'destructive',
                });
                const minReceive = (MIN_SEND_AMOUNT_AED - TRANSACTION_FEE) * EXCHANGE_RATE;
                handleReceiveAmountChange(formatAmount(minReceive > 0 ? minReceive : 0));
            } else {
                handleReceiveAmountChange(formatAmount(receiveValue));
            }
        }
    };

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold text-center flex-grow -ml-10">
                        International Transfer
                    </h1>
                </header>
                
                <div className="flex-grow p-6 space-y-4">
                    {/* Send Box */}
                    <div className="border rounded-xl p-4 space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">You send</span>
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
                            className="text-3xl font-bold h-14 text-right border-none focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner"
                            placeholder="0.00"
                        />
                    </div>

                    {/* Conversion Details */}
                    <div className="relative pl-8 my-4">
                        <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-300"></div>
                        <div className="space-y-4 text-left text-sm relative">
                            <div className="flex items-center">
                                <div className="absolute left-[-18px] w-2 h-2 rounded-full bg-blue-500"></div>
                                <p className="text-muted-foreground">1 AED = {EXCHANGE_RATE.toFixed(2)} INR</p>
                            </div>
                            <div className="flex items-center">
                                <div className="absolute left-[-18px] w-2 h-2 rounded-full bg-red-500"></div>
                                <p className="text-muted-foreground">Fee: {TRANSACTION_FEE.toFixed(2)} AED</p>
                            </div>
                        </div>
                    </div>
                    
                    {/* Receive Box */}
                     <div className="border rounded-xl p-4 space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Receiver gets</span>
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
                            className="text-3xl font-bold h-14 text-right border-none focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner"
                            placeholder="0.00"
                        />
                    </div>

                    {/* Delivery Method */}
                    <div className="space-y-2 pt-4">
                        <label className="text-sm font-medium text-muted-foreground">How would you like to send?</label>
                        <Select defaultValue="bank">
                            <SelectTrigger className="w-full h-14 text-base">
                                <SelectValue placeholder="Select a delivery method" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="bank">
                                    <div className="flex items-center gap-3">
                                        <Landmark className="h-5 w-5 text-muted-foreground" />
                                        <span>Bank Transfer</span>
                                    </div>
                                </SelectItem>
                                <SelectItem value="upi">
                                    <div className="flex items-center gap-3">
                                        <Banknote className="h-5 w-5 text-muted-foreground" />
                                        <span>UPI</span>
                                    </div>
                                </SelectItem>
                                <SelectItem value="cash">
                                    <div className="flex items-center gap-3">
                                        <Users className="h-5 w-5 text-muted-foreground" />
                                        <span>Cash Pickup</span>
                                    </div>
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                </div>

                <div className="p-6 mt-auto">
                    <Button size="lg" className="w-full bg-[#00bf63] text-white text-lg font-bold hover:bg-[#00bf63]/90 h-12">
                        Continue
                    </Button>
                </div>
            </div>
        </main>
    );
}
