'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Landmark, Search, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { LocalReceiver } from '../page';
import { Toaster } from '@/components/ui/toaster';

const uaeBanks = [
    { name: 'First Abu Dhabi Bank (FAB)', branch: 'Main Branch, Abu Dhabi' },
    { name: 'Emirates NBD', branch: 'Deira, Dubai' },
    { name: 'Abu Dhabi Commercial Bank (ADCB)', branch: 'Head Office, Abu Dhabi' },
    { name: 'Dubai Islamic Bank (DIB)', branch: 'Main Branch, Dubai' },
    { name: 'Mashreq Bank', branch: 'Main Branch, Dubai' },
];

export default function AddReceiverPage() {
    const [step, setStep] = useState(1);
    const [iban, setIban] = useState('AE070331234567890123456');
    const [isFetching, setIsFetching] = useState(false);
    const [bankDetails, setBankDetails] = useState<{name: string, branch: string} | null>(null);
    const [fullName, setFullName] = useState('');
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();

    const amount = searchParams.get('amount') || '0';

    const handleFetchDetails = () => {
        if (!iban) {
            toast({ variant: 'destructive', title: 'Invalid IBAN', description: 'Please enter a valid IBAN.'});
            return;
        }
        setIsFetching(true);
        setTimeout(() => {
            const randomBank = uaeBanks[Math.floor(Math.random() * uaeBanks.length)];
            setBankDetails(randomBank);
            setIsFetching(false);
            setStep(2);
        }, 1500);
    }

    const handleAddReceiver = () => {
        if (!fullName || !iban || !bankDetails) {
            toast({ variant: 'destructive', title: 'Incomplete Details', description: 'Please fill in all the details.'});
            return;
        }

        const newReceiver: LocalReceiver = {
            name: fullName,
            bankName: bankDetails.name,
            iban: iban,
        };

        const existingReceivers: LocalReceiver[] = JSON.parse(sessionStorage.getItem('localReceivers') || '[]');
        const isDuplicate = existingReceivers.some(b => b.iban === newReceiver.iban);

        if (!isDuplicate) {
            const updatedReceivers = [newReceiver, ...existingReceivers];
            sessionStorage.setItem('localReceivers', JSON.stringify(updatedReceivers));
        }
        
        const params = new URLSearchParams({
            amount,
            receiverName: fullName,
            receiverIban: iban,
            bankName: bankDetails.name,
        });

        // Decide whether to go to confirmation or back to transfer page
        const transferAmount = parseFloat(amount);
        if (transferAmount > 0) {
             router.push(`/dashboard/local-transfer/confirmation?${params.toString()}`);
        } else {
             router.push(`/dashboard/local-transfer?${params.toString()}`);
        }
    }


    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/local-transfer">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>_THE_END_
                    </Button>
                    <h1 className="text-xl font-bold">
                        Add Receiver
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 space-y-4">
                    <div className="px-2">
                        <Progress value={step === 1 ? 50 : 100} className="w-full" />
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Receiver Details</CardTitle>
                            <CardDescription>Enter the receiver's IBAN to fetch their bank details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="iban">IBAN</Label>
                                <div className="flex gap-2">
                                    <Input id="iban" value={iban} onChange={(e) => setIban(e.target.value)} placeholder="AEXXXXXXXXXXXXXXXXXXXXX" readOnly={step > 1}/>
                                    {step === 1 && (
                                        <Button onClick={handleFetchDetails} disabled={isFetching}>
                                            {isFetching ? <Search className="h-4 w-4 animate-pulse" /> : <Search className="h-4 w-4" />}
                                        </Button>
                                    )}
                                </div>
                            </div>
                            
                            {bankDetails && (
                                <>
                                <div className="p-4 bg-gray-100 rounded-lg space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Landmark className="h-5 w-5 text-gray-500" />
                                        <p className="font-bold text-gray-800">{bankDetails.name}</p>
                                    </div>
                                    <p className="text-sm text-gray-600 pl-7">{bankDetails.branch}</p>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="fullName">Receiver Full Name</Label>
                                    <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="As per bank records" />
                                </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </div>
                 <div className="p-4 mt-auto border-t bg-white">
                    <Button onClick={handleAddReceiver} size="lg" className="w-full" disabled={step === 1 || !fullName}>
                        Add Receiver & Continue
                    </Button>
                </div>
            </div>
        </main>
    );
}
