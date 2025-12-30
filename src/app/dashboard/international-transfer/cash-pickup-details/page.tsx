'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Beneficiary } from '@/app/dashboard/international-transfer/page';

export default function CashPickupDetailsPage() {
    const router = useRouter();
    const { toast } = useToast();
    const searchParams = useSearchParams();
    const [fullName, setFullName] = useState('');
    const [mobile, setMobile] = useState('');

     const handleAddReceiver = () => {
         if (!fullName || !mobile) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please fill out all fields.',
            });
            return;
        }
        
        const newBeneficiary: Beneficiary = {
            name: fullName,
            details: `Mobile: ${mobile}`,
            type: 'cash',
        };

        const existingBeneficiaries: Beneficiary[] = JSON.parse(sessionStorage.getItem('beneficiaries') || '[]');
        const isDuplicate = existingBeneficiaries.some(b => b.details === newBeneficiary.details);

        if (!isDuplicate) {
            const updatedBeneficiaries = [...existingBeneficiaries, newBeneficiary];
            sessionStorage.setItem('beneficiaries', JSON.stringify(updatedBeneficiaries));
             toast({
                title: 'Receiver Added',
                description: 'The new cash pickup receiver has been saved.',
            });
        } else {
             toast({
                title: 'Receiver already exists',
                description: 'This beneficiary is already in your list.',
            });
        }
        
        const sendAmount = searchParams.get('sendAmount');
        const receiveAmount = searchParams.get('receiveAmount');

        const transferParams = new URLSearchParams({
            newBeneficiaryName: fullName,
            newBeneficiaryDetails: `Mobile: ${mobile}`,
            newBeneficiaryType: 'cash',
        });

        if (sendAmount) transferParams.set('sendAmount', sendAmount);
        if (receiveAmount) transferParams.set('receiveAmount', receiveAmount);

        router.push(`/dashboard/international-transfer?${transferParams.toString()}`);
    }

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/international-transfer">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold text-center flex-grow -ml-10">
                        Add Cash Pickup Receiver
                    </h1>
                </header>
                
                 <div className="flex-grow p-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>New Cash Pickup Receiver</CardTitle>
                            <CardDescription>Enter the receiver's details for cash pickup.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="fullName">Receiver's Full Name</Label>
                                <Input id="fullName" placeholder="As per government ID" value={fullName} onChange={e => setFullName(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="address">Receiver's Full Address</Label>
                                <Input id="address" placeholder="Enter full address" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="mobile">Receiver's Mobile Number</Label>
                                <Input id="mobile" type="tel" placeholder="+91 XXXX XXXX" value={mobile} onChange={e => setMobile(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="relationship">Relationship with Receiver</Label>
                                <Select>
                                    <SelectTrigger id="relationship">
                                        <SelectValue placeholder="Select relationship" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="family">Family</SelectItem>
                                        <SelectItem value="friend">Friend</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="purpose">Purpose of Remittance</Label>
                                <Select>
                                    <SelectTrigger id="purpose">
                                        <SelectValue placeholder="Select purpose" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="family-support">Family Support</SelectItem>
                                        <SelectItem value="personal-use">Personal Use</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button onClick={handleAddReceiver} className="w-full">Add Receiver</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
