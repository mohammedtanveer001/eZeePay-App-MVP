'use client';

import { useState, useEffect, Suspense, MouseEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';

const TRANSACTION_FEE = 10;

export type LocalReceiver = {
    name: string;
    bankName: string;
    iban: string;
};

const defaultLocalReceivers: LocalReceiver[] = [
    { name: 'Mohammed Tanveer', bankName: 'Emirates NBD', iban: 'AE070331234567890123456' },
];

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="21" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);

function LocalTransferContent() {
    const [amount, setAmount] = useState('100.00');
    const [receivers, setReceivers] = useState<LocalReceiver[]>([]);
    const [selectedReceiver, setSelectedReceiver] = useState<LocalReceiver | null>(null);
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();

    useEffect(() => {
        const stored = sessionStorage.getItem('localReceivers');
        if (stored) {
            setReceivers(JSON.parse(stored));
        } else {
            sessionStorage.setItem('localReceivers', JSON.stringify(defaultLocalReceivers));
            setReceivers(defaultLocalReceivers);
        }
    }, []);

    useEffect(() => {
        const receiverName = searchParams.get('receiverName');
        const bankName = searchParams.get('bankName');
        const receiverIban = searchParams.get('receiverIban');

        if (receiverName && bankName && receiverIban) {
            const newReceiver: LocalReceiver = {
                name: receiverName,
                bankName: bankName,
                iban: receiverIban,
            };

            setReceivers(prev => {
                const exists = prev.some(b => b.iban === newReceiver.iban);
                if (!exists) {
                    const updated = [newReceiver, ...prev];
                    sessionStorage.setItem('localReceivers', JSON.stringify(updated));
                    return updated;
                }
                return prev;
            });
            setSelectedReceiver(newReceiver);
            
            const current = new URLSearchParams(Array.from(searchParams.entries()));
            current.delete('receiverName');
            current.delete('bankName');
            current.delete('receiverIban');
            const search = current.toString();
            const query = search ? `?${search}` : "";
            router.replace(`/dashboard/local-transfer${query}`);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams]);

    const total = parseFloat(amount || '0') + TRANSACTION_FEE;

    const handleContinue = () => {
        if (!selectedReceiver) {
            toast({
                variant: 'destructive',
                title: 'No Receiver Selected',
                description: 'Please select a receiver to continue.',
            });
            return;
        }

        const params = new URLSearchParams({
            amount,
            receiverName: selectedReceiver.name,
            receiverIban: selectedReceiver.iban,
            bankName: selectedReceiver.bankName,
        });

        router.push(`/dashboard/local-transfer/confirmation?${params.toString()}`);
    }

    const handleAmountChange = (value: string) => {
        setAmount(value);
    }

    const handleBlur = () => {
        const value = parseFloat(amount);
        if (!isNaN(value)) {
            setAmount(value.toFixed(2));
        } else if (amount === '') {
            setAmount('0.00');
        }
    }
    
    const handleDeleteReceiver = (e: MouseEvent<HTMLButtonElement>, receiverToDelete: LocalReceiver) => {
        e.stopPropagation();
        const updatedReceivers = receivers.filter(r => r.iban !== receiverToDelete.iban);
        setReceivers(updatedReceivers);
        sessionStorage.setItem('localReceivers', JSON.stringify(updatedReceivers));
        if (selectedReceiver?.iban === receiverToDelete.iban) {
            setSelectedReceiver(null);
        }
        toast({
            title: 'Receiver Deleted',
            description: `${receiverToDelete.name} has been removed from your list.`
        });
    };

    const mostRecentReceiver = receivers[0];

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
                        Local Transfer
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
                            <CardDescription>How much would you like to send?</CardDescription>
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

                    <div className="space-y-2 pt-2">
                        <div className="flex justify-between items-center">
                            <h2 className="text-md font-bold text-gray-800">Choose Receiver</h2>
                            <Link href="/dashboard/local-transfer/receivers" className="text-sm font-semibold text-[#00bf63]">
                                See All
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            {mostRecentReceiver && (
                                 <div 
                                    onClick={() => setSelectedReceiver(mostRecentReceiver)}
                                    className={cn(
                                        "relative border-2 rounded-xl p-3 flex flex-col justify-between cursor-pointer overflow-hidden",
                                        selectedReceiver?.iban === mostRecentReceiver.iban ? 'border-[#00bf63]' : 'border-gray-200'
                                    )}
                                >
                                    <div>
                                        <p className="font-bold text-sm pr-6 truncate">{mostRecentReceiver.name}</p>
                                        <p className="text-xs text-muted-foreground mt-1 truncate">{mostRecentReceiver.bankName}</p>
                                        <p className="text-xs text-muted-foreground truncate">IBAN: {mostRecentReceiver.iban}</p>
                                    </div>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-8 w-8 text-gray-400 hover:bg-red-100 hover:text-red-600 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent className="max-w-xs mx-auto">
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Delete Receiver?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Are you sure you want to delete {mostRecentReceiver.name}? This action cannot be undone.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter className="grid grid-cols-2 gap-2">
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={(e) => handleDeleteReceiver(e, mostRecentReceiver)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            )}
                            <Link href={`/dashboard/local-transfer/add-receiver?amount=${amount}`} className="border border-dashed rounded-xl p-3 flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-gray-50">
                                <div className="bg-gray-200 rounded-full p-1">
                                    <Plus className="h-5 w-5 text-gray-600" />
                                </div>
                                <p className="text-sm font-semibold text-center text-gray-600">Add Receiver</p>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="fixed bottom-20 left-0 right-0 max-w-sm mx-auto p-4 border-t bg-white">
                    <Button onClick={handleContinue} size="lg" className="w-full" disabled={!selectedReceiver || !amount || parseFloat(amount) <= 0}>
                        Continue
                    </Button>
                </div>
                 <BottomNavBar />
            </div>
        </main>
    );
}

export default function LocalTransferPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LocalTransferContent />
        </Suspense>
    );
}
