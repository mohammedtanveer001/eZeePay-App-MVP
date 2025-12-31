'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Home, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { Checkbox } from '@/components/ui/checkbox';

const MOCK_USER_SALARY = 1200; // Mock salary for demo purposes

const plans = {
    'Category A': {
        id: 'category-a',
        name: 'Category A',
        description: 'For employees with a basic salary of AED 16,000 or less.',
        frequencies: [
            { id: 'monthly', name: 'Monthly', price: 5.25, period: 'billed monthly' },
            { id: 'quarterly', name: 'Quarterly', price: 15.75, period: 'billed every 3 months' },
            { id: 'semi-annually', name: 'Semi-Annually', price: 31.50, period: 'billed every 6 months' },
            { id: 'annually', name: 'Annually', price: 63, period: 'billed yearly' },
        ]
    },
    'Category B': {
        id: 'category-b',
        name: 'Category B',
        description: 'For employees with a basic salary over AED 16,000.',
        frequencies: [
            { id: 'monthly', name: 'Monthly', price: 10.50, period: 'billed monthly' },
            { id: 'quarterly', name: 'Quarterly', price: 31.50, period: 'billed every 3 months' },
            { id: 'semi-annually', name: 'Semi-Annually', price: 63, period: 'billed every 6 months' },
            { id: 'annually', name: 'Annually', price: 126, period: 'billed yearly' },
        ]
    }
};

type Plan = typeof plans['Category A'];
type Frequency = Plan['frequencies'][0];

export default function IloePage() {
    const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
    const [selectedFrequency, setSelectedFrequency] = useState<Frequency | null>(null);
    const [autoRenew, setAutoRenew] = useState(true);
    const router = useRouter();
    const { toast } = useToast();

    useEffect(() => {
        const plan = MOCK_USER_SALARY <= 16000 ? plans['Category A'] : plans['Category B'];
        setSelectedPlan(plan);
        setSelectedFrequency(plan.frequencies[3]); // Default to Annual
    }, []);


    const handleContinue = () => {
        if (!selectedPlan || !selectedFrequency) {
            toast({
                variant: 'destructive',
                title: 'No Payment Option Selected',
                description: 'Please select a payment frequency to continue.',
            });
            return;
        }

        const params = new URLSearchParams({
            planId: selectedPlan.id,
            planName: selectedPlan.name,
            frequencyName: selectedFrequency.name,
            price: selectedFrequency.price.toString(),
            autoRenew: String(autoRenew),
        });
        router.push(`/dashboard/iloe/confirmation?${params.toString()}`);
    };

    if (!selectedPlan || !selectedFrequency) {
        return (
             <div className="flex justify-center bg-gray-100">
                <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex items-center justify-center">
                    <p>Loading your plan...</p>
                </div>
            </div>
        );
    }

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
                        ILOE Subscription
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 space-y-4">
                    <Card className="shadow-none border-none text-center">
                        <CardHeader>
                            <div className="mx-auto bg-blue-100 p-3 rounded-full w-fit">
                                <ShieldCheck className="h-10 w-10 text-blue-600" />
                            </div>
                            <CardTitle>Secure Your Income</CardTitle>
                            <CardDescription>
                                Your plan is automatically selected based on your salary.
                            </CardDescription>
                        </CardHeader>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">{selectedPlan.name}</CardTitle>
                             <CardDescription>{selectedPlan.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <RadioGroup value={selectedFrequency.id} onValueChange={(id) => {
                                 const freq = selectedPlan.frequencies.find(f => f.id === id);
                                 if(freq) setSelectedFrequency(freq);
                             }} className="space-y-3">
                                {selectedPlan.frequencies.map((freq) => (
                                    <Label 
                                        key={freq.id}
                                        htmlFor={freq.id}
                                        className={cn(
                                            "block border-2 p-3 rounded-lg cursor-pointer transition-all",
                                            selectedFrequency?.id === freq.id ? "border-primary bg-primary/5" : "border-gray-200 bg-white"
                                        )}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex-grow">
                                                <h3 className="font-bold">{freq.name}</h3>
                                                <p className="text-xs text-muted-foreground mt-1">{freq.period}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-primary">AED {freq.price.toFixed(2)}</p>
                                                <RadioGroupItem value={freq.id} id={freq.id} className="ml-auto mt-1"/>
                                            </div>
                                        </div>
                                    </Label>
                                ))}
                            </RadioGroup>
                        </CardContent>
                    </Card>
                    
                    <div className="flex items-center space-x-2 p-2">
                        <Checkbox id="auto-renew" checked={autoRenew} onCheckedChange={(checked) => setAutoRenew(checked as boolean)} />
                        <Label htmlFor="auto-renew" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Auto-renew my subscription
                        </Label>
                    </div>

                </div>

                <div className="p-4 mt-auto border-t bg-white">
                    <Button onClick={handleContinue} size="lg" className="w-full" disabled={!selectedFrequency}>
                        Continue
                    </Button>
                </div>
            </div>
        </main>
    );
}
