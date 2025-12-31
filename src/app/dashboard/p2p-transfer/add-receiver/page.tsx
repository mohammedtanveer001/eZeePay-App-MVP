
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { P2PReceiver } from '../page';

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);


export default function AddP2PReceiverPage() {
    const [name, setName] = useState('');
    const [mobile, setMobile] = useState('');
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();

    const amount = searchParams.get('amount') || '0';

    const handleAddReceiver = () => {
        if (!name || mobile.length !== 9) {
            toast({ variant: 'destructive', title: 'Invalid Details', description: 'Please enter a name and a valid 9-digit mobile number.'});
            return;
        }

        const fullMobile = `+971${mobile}`;

        const newReceiver: P2PReceiver = {
            name,
            mobileNumber: fullMobile,
        };

        const existingReceivers: P2PReceiver[] = JSON.parse(sessionStorage.getItem('p2pReceivers') || '[]');
        const isDuplicate = existingReceivers.some(b => b.mobileNumber === newReceiver.mobileNumber);

        if (!isDuplicate) {
            const updatedReceivers = [newReceiver, ...existingReceivers];
            sessionStorage.setItem('p2pReceivers', JSON.stringify(updatedReceivers));
        }
        
        const params = new URLSearchParams({
            amount,
            receiverName: name,
            mobileNumber: fullMobile,
        });

        const transferAmount = parseFloat(amount);
        if (transferAmount > 0) {
             router.push(`/dashboard/p2p-transfer?${params.toString()}`);
        } else {
             router.push(`/dashboard/p2p-transfer/receivers`);
        }
    }


    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/p2p-transfer">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Add P2P Receiver
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>New Receiver</CardTitle>
                            <CardDescription>Enter the receiver's details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Receiver's Name</Label>
                                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter full name" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="mobile">Receiver's Mobile Number</Label>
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
                                        value={mobile}
                                        onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, ''))}
                                        maxLength={9}
                                    />
                                </div>
                            </div>
                            <Button onClick={handleAddReceiver} className="w-full" size="lg">
                                Add Receiver
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
