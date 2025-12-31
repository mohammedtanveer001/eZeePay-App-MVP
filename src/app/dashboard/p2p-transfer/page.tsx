
'use client';

import { useState, useEffect, Suspense, MouseEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, Plus, Trash2, Users } from 'lucide-react';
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const TRANSACTION_FEE = 1.05;

export type P2PReceiver = {
    name: string;
    mobileNumber: string;
    avatarUrl?: string;
};

const defaultP2PReceivers: P2PReceiver[] = [
    { name: 'Ahmed', mobileNumber: '+971501234567', avatarUrl: 'https://picsum.photos/seed/2/40/40' },
    { name: 'Fatima', mobileNumber: '+971559876543', avatarUrl: 'https://picsum.photos/seed/3/40/40' },
];

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="21" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);

function P2PTransferContent() {
    const [amount, setAmount] = useState('50.00');
    const [receivers, setReceivers] = useState<P2PReceiver[]>([]);
    const [selectedReceiver, setSelectedReceiver] = useState<P2PReceiver | null>(null);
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

    useEffect(() => {
        const receiverName = searchParams.get('receiverName');
        const mobileNumber = searchParams.get('mobileNumber');

        if (receiverName && mobileNumber) {
            const newReceiver: P2PReceiver = {
                name: receiverName,
                mobileNumber: mobileNumber,
                avatarUrl: `https://picsum.photos/seed/${Math.random()}/40/40`,
            };

            setReceivers(prev => {
                const exists = prev.some(b => b.mobileNumber === newReceiver.mobileNumber);
                if (!exists) {
                    const updated = [newReceiver, ...prev];
                    sessionStorage.setItem('p2pReceivers', JSON.stringify(updated));
                    return updated;
                }
                return prev;
            });
            setSelectedReceiver(newReceiver);
            
            const current = new URLSearchParams(Array.from(searchParams.entries()));
            current.delete('receiverName');
            current.delete('mobileNumber');
            const search = current.toString();
            const query = search ? `?${search}` : "";
            router.replace(`/dashboard/p2p-transfer${query}`);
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
            receiverName: selectedReceiver.name,
            receiverMobile: selectedReceiver.mobileNumber,
            fee: TRANSACTION_FEE.toFixed(2),
        });

        router.push(`/dashboard/p2p-transfer/confirmation?${params.toString()}`);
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
    
    const handleDeleteReceiver = (e: MouseEvent<HTMLButtonElement>, receiverToDelete: P2PReceiver) => {
        e.stopPropagation();
        const updatedReceivers = receivers.filter(r => r.mobileNumber !== receiverToDelete.mobileNumber);
        setReceivers(updatedReceivers);
        sessionStorage.setItem('p2pReceivers', JSON.stringify(updatedReceivers));
        if (selectedReceiver?.mobileNumber === receiverToDelete.mobileNumber) {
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

                    <div className="space-y-2 pt-2">
                        <div className="flex justify-between items-center">
                            <h2 className="text-md font-bold text-gray-800">Choose Receiver</h2>
                            <Link href="/dashboard/p2p-transfer/receivers" className="text-sm font-semibold text-[#00bf63]">
                                See All
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            {mostRecentReceiver && (
                                 <div 
                                    onClick={() => setSelectedReceiver(mostRecentReceiver)}
                                    className={cn(
                                        "relative border-2 rounded-xl p-3 flex flex-col justify-between cursor-pointer overflow-hidden",
                                        selectedReceiver?.mobileNumber === mostRecentReceiver.mobileNumber ? 'border-[#00bf63]' : 'border-gray-200'
                                    )}
                                >
                                    <div className='flex items-center gap-2'>
                                        <Avatar>
                                            <AvatarImage src={mostRecentReceiver.avatarUrl} />
                                            <AvatarFallback>{mostRecentReceiver.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-bold text-sm pr-6 truncate">{mostRecentReceiver.name}</p>
                                            <p className="text-xs text-muted-foreground mt-1 truncate">{mostRecentReceiver.mobileNumber}</p>
                                        </div>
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
                            <Link href={`/dashboard/p2p-transfer/add-receiver?amount=${amount}`} className="border border-dashed rounded-xl p-3 flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-gray-50">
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

export default function P2PTransferPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <P2PTransferContent />
        </Suspense>
    );
}
