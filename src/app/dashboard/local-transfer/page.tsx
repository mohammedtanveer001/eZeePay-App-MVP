'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Landmark, Home, User, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

const TRANSACTION_FEE = 10;

export type LocalBeneficiary = {
    name: string;
    bankName: string;
    iban: string;
};

const defaultLocalBeneficiaries: LocalBeneficiary[] = [
    { name: 'John Doe', bankName: 'Emirates NBD', iban: 'AE070331234567890123456' },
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
    const [beneficiaries, setBeneficiaries] = useState<LocalBeneficiary[]>([]);
    const [selectedBeneficiary, setSelectedBeneficiary] = useState<LocalBeneficiary | null>(null);
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();

    useEffect(() => {
        const stored = sessionStorage.getItem('localBeneficiaries');
        if (stored) {
            setBeneficiaries(JSON.parse(stored));
        } else {
            sessionStorage.setItem('localBeneficiaries', JSON.stringify(defaultLocalBeneficiaries));
            setBeneficiaries(defaultLocalBeneficiaries);
        }
    }, []);

    useEffect(() => {
        const beneficiaryName = searchParams.get('beneficiaryName');
        const bankName = searchParams.get('bankName');
        const beneficiaryIban = searchParams.get('beneficiaryIban');

        if (beneficiaryName && bankName && beneficiaryIban) {
            const newBeneficiary: LocalBeneficiary = {
                name: beneficiaryName,
                bankName: bankName,
                iban: beneficiaryIban,
            };

            setBeneficiaries(prev => {
                const exists = prev.some(b => b.iban === newBeneficiary.iban);
                if (!exists) {
                    const updated = [newBeneficiary, ...prev];
                    sessionStorage.setItem('localBeneficiaries', JSON.stringify(updated));
                    return updated;
                }
                return prev;
            });
            setSelectedBeneficiary(newBeneficiary);
            
            const current = new URLSearchParams(Array.from(searchParams.entries()));
            current.delete('beneficiaryName');
            current.delete('bankName');
            current.delete('beneficiaryIban');
            const search = current.toString();
            const query = search ? `?${search}` : "";
            router.replace(`/dashboard/local-transfer${query}`);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams]);

    const total = parseFloat(amount || '0') + TRANSACTION_FEE;

    const handleContinue = () => {
        if (!selectedBeneficiary) {
            toast({
                variant: 'destructive',
                title: 'No Beneficiary Selected',
                description: 'Please select a beneficiary to continue.',
            });
            return;
        }

        const params = new URLSearchParams({
            amount,
            beneficiaryName: selectedBeneficiary.name,
            beneficiaryIban: selectedBeneficiary.iban,
            bankName: selectedBeneficiary.bankName,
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

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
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
                
                <div className="flex-grow p-4 space-y-4">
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

                    <div className="space-y-2">
                        <CardHeader className="p-0 mb-2">
                            <CardTitle className="text-lg">Choose Beneficiary</CardTitle>
                        </CardHeader>
                        <div className="space-y-2">
                            {beneficiaries.map((b, i) => (
                                <div key={i} onClick={() => setSelectedBeneficiary(b)} className={`border-2 p-3 rounded-lg cursor-pointer ${selectedBeneficiary?.iban === b.iban ? 'border-primary' : 'border-gray-200'}`}>
                                    <p className="font-bold text-sm">{b.name}</p>
                                    <p className="text-xs text-muted-foreground">{b.bankName}</p>
                                    <p className="text-xs text-muted-foreground">IBAN: {b.iban}</p>
                                </div>
                            ))}
                            <Link href={`/dashboard/local-transfer/add-beneficiary?amount=${amount}`} className="border border-dashed rounded-xl p-3 flex items-center justify-center gap-1 cursor-pointer hover:bg-gray-50 text-sm font-semibold text-primary">
                                <Plus className="h-5 w-5" />
                                Add New Beneficiary
                            </Link>
                        </div>
                    </div>

                </div>
                <div className="p-4 mt-auto border-t bg-white">
                    <Button onClick={handleContinue} size="lg" className="w-full" disabled={!selectedBeneficiary || !amount || parseFloat(amount) <= 0}>
                        Continue
                    </Button>
                </div>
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
