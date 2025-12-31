'use client';

import { useState } from 'react';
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

const plans = [
    {
        id: 'category-a',
        name: 'Category A',
        description: 'For employees with a basic salary of AED 16,000 or less.',
        price: 63, // 60 + 3 VAT
        period: '1 Year',
        monthlyCost: 'AED 5.25/month (incl. VAT)',
    },
    {
        id: 'category-b',
        name: 'Category B',
        description: 'For employees with a basic salary over AED 16,000.',
        price: 126, // 120 + 6 VAT
        period: '1 Year',
        monthlyCost: 'AED 10.50/month (incl. VAT)',
    }
];

export default function IloePage() {
    const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
    const router = useRouter();
    const { toast } = useToast();

    const handleContinue = () => {
        if (!selectedPlanId) {
            toast({
                variant: 'destructive',
                title: 'No Plan Selected',
                description: 'Please select an ILOE plan to continue.',
            });
            return;
        }

        const selectedPlan = plans.find(p => p.id === selectedPlanId);
        if (selectedPlan) {
            const params = new URLSearchParams({
                planId: selectedPlan.id,
                planName: selectedPlan.name,
                price: selectedPlan.price.toString(),
            });
            router.push(`/dashboard/iloe/confirmation?${params.toString()}`);
        }
    };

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
                    <Card className="shadow-none border-none">
                        <CardHeader className="text-center">
                            <div className="mx-auto bg-blue-100 p-3 rounded-full w-fit">
                                <ShieldCheck className="h-10 w-10 text-blue-600" />
                            </div>
                            <CardTitle>Secure Your Income</CardTitle>
                            <CardDescription>
                                Subscribe to the Involuntary Loss of Employment (ILOE) scheme as per UAE regulations.
                            </CardDescription>
                        </CardHeader>
                    </Card>

                    <RadioGroup value={selectedPlanId || ''} onValueChange={setSelectedPlanId} className="space-y-3">
                        {plans.map((plan) => (
                            <Label 
                                key={plan.id}
                                htmlFor={plan.id}
                                className={cn(
                                    "block border-2 p-4 rounded-lg cursor-pointer transition-all",
                                    selectedPlanId === plan.id ? "border-primary bg-primary/5" : "border-gray-200 bg-white"
                                )}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-grow">
                                        <h3 className="font-bold">{plan.name}</h3>
                                        <p className="text-xs text-muted-foreground mt-1 pr-4">{plan.description}</p>
                                    </div>
                                    <RadioGroupItem value={plan.id} id={plan.id} />
                                </div>
                                <div className="mt-4 pt-4 border-t border-dashed">
                                    <div className="flex items-baseline justify-between">
                                        <div>
                                            <p className="text-2xl font-bold text-primary">AED {plan.price}</p>
                                            <p className="text-xs text-muted-foreground">{plan.period}</p>
                                        </div>
                                        <p className="text-sm font-semibold">{plan.monthlyCost}</p>
                                    </div>
                                </div>
                            </Label>
                        ))}
                    </RadioGroup>
                </div>

                <div className="p-4 mt-auto border-t bg-white">
                    <Button onClick={handleContinue} size="lg" className="w-full" disabled={!selectedPlanId}>
                        Continue
                    </Button>
                </div>
            </div>
        </main>
    );
}