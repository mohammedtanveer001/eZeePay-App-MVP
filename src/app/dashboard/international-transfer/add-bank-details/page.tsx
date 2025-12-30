'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

type Step = 'ifsc' | 'beneficiary' | 'bank' | 'purpose';

export default function AddBankDetailsPage() {
    const [step, setStep] = useState<Step>('ifsc');
    const router = useRouter();
    const { toast } = useToast();

    const progressValue = {
        ifsc: 25,
        beneficiary: 50,
        bank: 75,
        purpose: 100,
    };
    
    const handleNext = () => {
        if (step === 'ifsc') setStep('beneficiary');
        else if (step === 'beneficiary') setStep('bank');
        else if (step === 'bank') setStep('purpose');
    };

    const handlePrevious = () => {
        if (step === 'beneficiary') setStep('ifsc');
        if (step === 'bank') setStep('beneficiary');
        else if (step === 'purpose') setStep('bank');
    };

    const handleAddReceiver = () => {
        toast({
            title: 'Receiver Added',
            description: 'The new bank account receiver has been saved.',
        });
        router.push('/dashboard/international-transfer');
    }

    const renderStep = () => {
        switch (step) {
            case 'ifsc':
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="ifsc">IFSC Code</Label>
                            <Input id="ifsc" placeholder="Enter IFSC code" />
                        </div>
                        <div className="text-center">
                            <Button variant="link" className="text-primary p-0 h-auto">
                                Find IFSC code
                            </Button>
                        </div>
                        <Button onClick={handleNext} className="w-full">Continue</Button>
                    </div>
                );
            case 'beneficiary':
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="fullName">Receiver's Full Name</Label>
                            <Input id="fullName" placeholder="Enter full name" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="address">Receiver's Address</Label>
                            <Input id="address" placeholder="Enter address" />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <Button onClick={handlePrevious} variant="outline">Back</Button>
                            <Button onClick={handleNext}>Continue</Button>
                        </div>
                    </div>
                );
            case 'bank':
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="bankName">Bank Name</Label>
                            <Input id="bankName" placeholder="e.g., State Bank of India" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="accountNumber">Account Number</Label>
                            <Input id="accountNumber" placeholder="Enter account number" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="accountType">Account Type</Label>
                            <Select>
                                <SelectTrigger id="accountType">
                                    <SelectValue placeholder="Select account type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="savings">Savings</SelectItem>
                                    <SelectItem value="current">Current</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <Button onClick={handlePrevious} variant="outline">Back</Button>
                            <Button onClick={handleNext}>Continue</Button>
                        </div>
                    </div>
                );
            case 'purpose':
                return (
                     <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="relationship">Relationship with Receiver</Label>
                            <Select>
                                <SelectTrigger id="relationship">
                                    <SelectValue placeholder="Select relationship" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="family">Family</SelectItem>
                                    <SelectItem value="friend">Friend</SelectItem>
                                    <SelectItem value="business">Business</SelectItem>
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
                                    <SelectItem value="education">Education</SelectItem>
                                    <SelectItem value="medical">Medical Treatment</SelectItem>
                                    <SelectItem value="investment">Investment</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <Button onClick={handlePrevious} variant="outline">Back</Button>
                            <Button onClick={handleAddReceiver}>Add Receiver</Button>
                        </div>
                    </div>
                );
        }
    };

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
                        Add Bank Receiver
                    </h1>
                </header>
                
                <div className="flex-grow p-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>New Bank Receiver</CardTitle>
                            <CardDescription>Enter the receiver's bank details.</CardDescription>
                             <div className="pt-4">
                                <Progress value={progressValue[step]} className="w-full" />
                            </div>
                        </CardHeader>
                        <CardContent>
                           {renderStep()}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
