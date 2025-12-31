'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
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
import { Beneficiary } from '@/app/dashboard/international-transfer/page';
import { Toaster } from '@/components/ui/toaster';

type Step = 'ifsc' | 'details';

const mockIfscData = {
    'State Bank of India': [
        { branch: 'Mumbai Main Branch', ifsc: 'SBIN0000300' },
        { branch: 'Delhi Connaught Place', ifsc: 'SBIN0000691' },
    ],
    'HDFC Bank': [
        { branch: 'Bangalore - Koramangala', ifsc: 'HDFC0000563' },
        { branch: 'Chennai - T Nagar', ifsc: 'HDFC0000005' },
    ],
    'ICICI Bank': [
        { branch: 'Pune - Camp', ifsc: 'ICIC0000085' },
        { branch: 'Kolkata - Salt Lake', ifsc: 'ICIC0000106' },
    ],
};

type BankName = keyof typeof mockIfscData;

const IndiaFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 9 6" className="rounded-sm">
        <rect width="9" height="2" fill="#FF9933"/>
        <rect width="9" height="2" y="2" fill="#FFFFFF"/>
        <rect width="9" height="2" y="4" fill="#138808"/>
        <circle cx="4.5" cy="3" r="0.8" fill="#000080"/>
    </svg>
);


export default function AddBankDetailsPage() {
    const [step, setStep] = useState<Step>('ifsc');
    const [ifscCode, setIfscCode] = useState('');
    const [fullName, setFullName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [fullNameError, setFullNameError] = useState('');
    const [selectedBank, setSelectedBank] = useState<BankName | ''>('');
    const [selectedBranch, setSelectedBranch] = useState('');
    const [foundIfsc, setFoundIfsc] = useState('');
    const router = useRouter();
    const { toast } = useToast();
    const searchParams = useSearchParams();

    const progressValue = {
        ifsc: 50,
        details: 100,
    };

    const validateFullName = (name: string): boolean => {
        const trimmedName = name.trim();
        const isValid = trimmedName.includes(' ') && trimmedName.split(' ').filter(n => n).length >= 2;
        if (!isValid) {
            setFullNameError('Please enter a valid full name with a space between first and last name.');
        } else {
            setFullNameError('');
        }
        return isValid;
    };
    
    const handleNext = () => {
        if (step === 'ifsc') {
            if (ifscCode.trim() !== '' && /^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscCode.trim())) {
                setStep('details');
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Invalid IFSC Code',
                    description: 'Please enter a valid 11-digit IFSC code.',
                })
            }
        }
        else if (step === 'details') {
            if(validateFullName(fullName) && accountNumber) {
                handleAddReceiver();
            } else {
                 toast({
                    variant: 'destructive',
                    title: 'Incomplete Details',
                    description: 'Please fill out all the required fields.',
                })
            }
        }
    };

    const handlePrevious = () => {
        if (step === 'details') setStep('ifsc');
    };

    const handleAddReceiver = () => {
        const newBeneficiary: Beneficiary = {
            name: fullName,
            details: `A/c # ${accountNumber}`,
            type: 'bank',
            ifsc: ifscCode,
        };

        const existingBeneficiaries: Beneficiary[] = JSON.parse(sessionStorage.getItem('beneficiaries') || '[]');
        const isDuplicate = existingBeneficiaries.some(b => b.details === newBeneficiary.details);

        if (!isDuplicate) {
            const updatedBeneficiaries = [...existingBeneficiaries, newBeneficiary];
            sessionStorage.setItem('beneficiaries', JSON.stringify(updatedBeneficiaries));
        } else {
            toast({
                title: 'Receiver already exists',
                description: 'This beneficiary is already in your list.',
            });
        }
        
        const sendAmount = searchParams.get('sendAmount');
        const receiveAmount = searchParams.get('receiveAmount');
        
        const params = new URLSearchParams({
            fullName,
            accountNumber,
            ifscCode,
        });

        if (sendAmount && parseFloat(sendAmount) > 0) {
            params.set('sendAmount', sendAmount);
        }
        if (receiveAmount && parseFloat(receiveAmount) > 0) {
            params.set('receiveAmount', receiveAmount);
        }

        if (params.get('sendAmount')) {
             router.push(`/dashboard/international-transfer/add-bank-details/success?${params.toString()}`);
        } else {
            router.push('/dashboard/receivers');
        }
    }

    const handleBranchChange = (branchIfsc: string) => {
        const [branch, ifsc] = branchIfsc.split('|');
        setSelectedBranch(branch);
        setFoundIfsc(ifsc);
    }

    const handleUseIfscCode = () => {
        if (foundIfsc) {
            setIfscCode(foundIfsc);
        }
    }

    const renderStep = () => {
        switch (step) {
            case 'ifsc':
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="ifsc">IFSC Code</Label>
                            <Input id="ifsc" placeholder="Enter IFSC code" value={ifscCode} onChange={(e) => setIfscCode(e.target.value.toUpperCase())} maxLength={11} />
                        </div>
                        <div className="text-center">
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="link" className="text-primary p-0 h-auto">
                                        Find IFSC code
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="max-w-xs mx-auto">
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Find IFSC Code</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Select the bank and branch to find the IFSC code.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <div className="space-y-4 py-4">
                                        <div className="space-y-2">
                                            <Label>Bank Name</Label>
                                            <Select onValueChange={(value) => setSelectedBank(value as BankName)}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a bank" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {Object.keys(mockIfscData).map(bank => (
                                                        <SelectItem key={bank} value={bank}>{bank}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        {selectedBank && (
                                            <div className="space-y-2">
                                                <Label>Branch Name</Label>
                                                <Select onValueChange={handleBranchChange}>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select a branch" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {mockIfscData[selectedBank].map(b => (
                                                            <SelectItem key={b.ifsc} value={`${b.branch}|${b.ifsc}`}>{b.branch}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        )}
                                        {foundIfsc && (
                                            <div className="space-y-2 pt-4">
                                                <Label className="font-bold">IFSC Code</Label>
                                                <div className="p-3 bg-gray-100 rounded-md text-center font-mono font-bold text-lg tracking-widest">
                                                    {foundIfsc}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <AlertDialogFooter className="grid grid-cols-2 gap-2">
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={handleUseIfscCode} disabled={!foundIfsc}>Use this IFSC</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                        <Button onClick={handleNext} className="w-full">Continue</Button>
                    </div>
                );
            case 'details':
                return (
                    <div className="space-y-3">
                        <div className="space-y-2">
                            <Label htmlFor="relationship">Relationship</Label>
                             <Select>
                                <SelectTrigger id="relationship">
                                    <SelectValue placeholder="Select relationship" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="family">Family</SelectItem>
                                    <SelectItem value="self">Self</SelectItem>
                                    <SelectItem value="friend">Friend</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="fullName">Receiver's Full Name</Label>
                            <Input 
                                id="fullName" 
                                placeholder="Enter full name" 
                                value={fullName} 
                                onChange={(e) => setFullName(e.target.value)}
                                onBlur={(e) => validateFullName(e.target.value)}
                            />
                            {fullNameError && <p className="text-red-500 text-xs mt-1">{fullNameError}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="mobile">Receiver's Mobile Number</Label>
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-2 border rounded-md px-3 h-10 bg-gray-100">
                                    <IndiaFlagIcon />
                                    <span className="font-semibold">+91</span>
                                </div>
                                <Input id="mobile" type="tel" placeholder="Enter 10-digit number" className="flex-1" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="accountNumber">Account Number</Label>
                            <Input id="accountNumber" placeholder="Enter account number" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>IFSC Code</Label>
                            <div className="p-3 bg-gray-100 rounded-md text-left font-mono font-bold text-sm">
                                {ifscCode}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-2">
                            <Button onClick={handlePrevious} variant="outline">Back</Button>
                            <Button onClick={handleNext}>Add Receiver</Button>
                        </div>
                    </div>
                );
        }
    };

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/international-transfer">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Add Bank Receiver
                    </h1>
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4">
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
