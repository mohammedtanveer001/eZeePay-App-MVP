'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronDown, Landmark, Banknote, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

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
const TRANSACTION_FEE = 15;

export default function InternationalTransferPage() {
    const [sendAmount, setSendAmount] = useState('1000');

    const receiveAmount = useMemo(() => {
        const amount = parseFloat(sendAmount);
        if (isNaN(amount) || amount <= 0) {
            return '0.00';
        }
        const amountAfterFee = amount - TRANSACTION_FEE;
        if(amountAfterFee < 0) return '0.00'
        return (amountAfterFee * EXCHANGE_RATE).toFixed(2);
    }, [sendAmount]);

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
                            onChange={(e) => setSendAmount(e.target.value)}
                            className="text-3xl font-bold h-14 text-right border-none focus-visible:ring-0 focus-visible:ring-offset-0"
                            placeholder="0.00"
                        />
                    </div>

                    {/* Conversion Details */}
                    <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                        <AccordionItem value="item-1" className="border-b-0">
                            <div className="relative my-[-1.5rem]">
                                <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gray-300"></div>
                                <div className="relative flex justify-center">
                                    <AccordionTrigger className="text-sm py-2 hover:no-underline justify-center gap-2 bg-white px-2">
                                        <span className="text-muted-foreground">Transaction Details</span>
                                        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 text-muted-foreground" />
                                    </AccordionTrigger>
                                </div>
                            </div>
                            <AccordionContent className="pt-2">
                                <div className="relative flex items-center justify-center h-16">
                                    <div className="w-px h-full bg-gray-300 absolute left-1/2 -translate-x-1/2" />
                                    <div className="absolute left-0 w-full flex flex-col justify-around h-full pl-[calc(50%-0.5rem)]">
                                        <div className="flex items-center">
                                            <div className="w-2 h-2 bg-blue-500 rounded-full z-10 -ml-1"></div>
                                            <p className="text-xs text-muted-foreground ml-3">1 AED = {EXCHANGE_RATE.toFixed(2)} INR</p>
                                        </div>
                                        <div className="flex items-center">
                                            <div className="w-2 h-2 bg-red-500 rounded-full z-10 -ml-1"></div>
                                            <p className="text-xs text-muted-foreground ml-3">Fee: {TRANSACTION_FEE.toFixed(2)} AED</p>
                                        </div>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                    
                    {/* Receive Box */}
                    <div className="border rounded-xl p-4 space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Recipient gets</span>
                            <div className="flex items-center gap-2">
                                <IndiaFlagIcon />
                                <span className="font-semibold">INR</span>
                            </div>
                        </div>
                        <div className="text-3xl font-bold text-right h-14 flex items-center justify-end">
                          {receiveAmount}
                        </div>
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
