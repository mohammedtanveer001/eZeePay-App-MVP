'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, Home, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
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

const plans = [
    {
        name: "Plan 1",
        price: 5.25,
        features: [
            { name: "Money transfer fees", value: "AED 15" },
            { name: "Cash Withdrawal", value: "1 Free / month" },
            { name: "Balance enquiry", value: "1 Free / month" },
            { name: "ATM Decline Fees", value: "AED 2.1" },
            { name: "eZ to eZ", value: "AED 0.75 / transfer" },
            { name: "Mobile Top-Up", value: "AED 1.05 / transfer" },
            { name: "Salary SMS", value: "AED 1.05" },
            { name: "Card transaction", value: "No fees (Unlimited)" },
            { name: "Online transaction", value: "No fees (Unlimited)" },
        ],
        footer: "Card Replacement - 1 Free/year",
    },
    {
        name: "Plan 2",
        price: 10.25,
        features: [
            { name: "Money transfer fees", value: "AED 8.00", original: "AED 15.00" },
            { name: "Cash Withdrawal", value: "2 Free / month" },
            { name: "Balance enquiry", value: "1 Free / month" },
            { name: "ATM Decline Fees", value: "AED 2.1" },
            { name: "eZ to eZ", value: "AED 0.525 / transfer" },
            { name: "Mobile Top-Up", value: "AED 0.525 / transfer" },
            { name: "Salary SMS", value: "AED 1.05" },
            { name: "Card transaction", value: "No fees (Unlimited)" },
            { name: "Online transaction", value: "No fees (Unlimited)" },
        ],
        footer: "Card Replacement - 2 Free/year",
    },
    {
        name: "Plan 3",
        price: 19.25,
        features: [
            { name: "Money transfer fees", value: "1 Free", original: "AED 15.00" },
            { name: "Cash Withdrawal", value: "Free", subValue: "Unlimited" },
            { name: "Balance enquiry", value: "Free", subValue: "Unlimited" },
            { name: "ATM Decline Fees", value: "AED 2.1" },
            { name: "eZ to eZ", value: "Free" },
            { name: "Mobile Top-Up", value: "Free", subValue: "Unlimited" },
            { name: "Salary SMS", value: "Free" },
            { name: "Card transaction", value: "No fees (Unlimited)" },
            { name: "Online transaction", value: "No fees (Unlimited)" },
        ],
        footer: "Card Replacement - 3 Free/year",
    }
];

export default function SubscriptionPage() {
    const [currentPlanIndex, setCurrentPlanIndex] = useState(0);
    const [selectedPlanIndex, setSelectedPlanIndex] = useState<number>(0);
    const { toast } = useToast();

    useEffect(() => {
        const storedPlanIndex = sessionStorage.getItem('currentPlanIndex');
        const planIndex = storedPlanIndex ? parseInt(storedPlanIndex, 10) : 0;
        setCurrentPlanIndex(planIndex);
        setSelectedPlanIndex(planIndex);
    }, []);

    const handlePlanChange = (newIndex: number) => {
        const newPlan = plans.find((_, i) => i === newIndex);
        if (!newPlan) return;

        const action = newIndex > currentPlanIndex ? 'upgraded' : 'downgraded';

        setCurrentPlanIndex(newIndex);
        setSelectedPlanIndex(newIndex);
        sessionStorage.setItem('currentPlanIndex', String(newIndex));
        toast({
            title: `Subscription ${action}`,
            description: `You will be charged the new fee of AED ${newPlan.price.toFixed(2)} from your next salary date.`,
        });
    };

    const orderedPlans = [
        plans[currentPlanIndex],
        ...plans.filter((_, index) => index !== currentPlanIndex)
    ];

    const getOriginalIndex = (planName: string) => {
        return plans.findIndex(p => p.name === planName);
    }


    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/settings">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">My Subscription</h1>
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-2 sm:p-4 overflow-x-auto">
                    <div className="flex gap-4 pb-4">
                        {orderedPlans.map((plan) => {
                            const originalIndex = getOriginalIndex(plan.name);
                            const isCurrent = originalIndex === currentPlanIndex;
                            const isSelected = originalIndex === selectedPlanIndex;
                            const action = originalIndex > currentPlanIndex ? 'upgrade' : 'downgrade';
                            const actionText = originalIndex > currentPlanIndex ? 'Upgrade' : 'Downgrade';
                            
                            return (
                                <Card 
                                    key={plan.name} 
                                    onClick={() => setSelectedPlanIndex(originalIndex)}
                                    className={cn(
                                        "min-w-[280px] flex flex-col border-2 relative cursor-pointer transition-all", 
                                        isCurrent ? 'border-yellow-400' : 'border-gray-200',
                                        isSelected ? 'border-blue-500 bg-blue-50' : 'bg-white'
                                    )}
                                >
                                    {isCurrent && (
                                         <div className="absolute top-2 right-2 bg-green-600 rounded-full h-6 w-6 flex items-center justify-center z-10">
                                            <Check className="h-4 w-4 text-white" />
                                        </div>
                                    )}
                                    {isSelected && !isCurrent && (
                                        <div className="absolute top-2 right-2 bg-blue-500 rounded-full p-1 z-10">
                                            <Check className="h-4 w-4 text-white" />
                                        </div>
                                    )}
                                    <CardHeader className={cn("p-4 text-center", isCurrent ? "bg-yellow-400" : "bg-gray-200")}>
                                        <CardTitle className={cn("flex items-center justify-center gap-2", isCurrent ? "text-black" : "text-gray-700")}>
                                            {plan.name} 
                                        </CardTitle>
                                        <CardDescription className={cn("text-xl font-bold", isCurrent ? "text-black" : "text-gray-800")}>
                                            Monthly fees AED {plan.price.toFixed(2)}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-4 space-y-2 flex-grow text-sm">
                                        {plan.features.map(feature => (
                                            <div key={feature.name} className="flex justify-between items-baseline">
                                                <p className="text-muted-foreground">{feature.name}</p>
                                                <div className="text-right">
                                                     {feature.original && <p className="text-xs text-red-500 line-through">{feature.original}</p>}
                                                    <p className={cn("font-semibold", feature.value.toLowerCase().includes('free') ? 'text-green-600' : 'text-foreground')}>
                                                        {feature.value}
                                                        {feature.subValue && <span className="text-xs text-muted-foreground ml-1">{feature.subValue}</span>}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </CardContent>
                                    <div className="p-4 mt-auto">
                                        <p className="text-center text-sm font-bold text-green-600 bg-green-100 rounded-lg p-2">{plan.footer}</p>
                                        
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button
                                                    disabled={isCurrent || !isSelected}
                                                    className="w-full mt-4"
                                                    variant={isCurrent ? 'secondary' : 'default'}
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    {isCurrent ? 'Current Plan' : actionText}
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent className="max-w-xs mx-auto">
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Confirm Subscription {actionText}</AlertDialogTitle>
                                                    <AlertDialogDescription asChild>
                                                        <div className="space-y-4">
                                                           <p>Are you sure you want to {action} to {plan.name}?</p>
                                                           <p>The new fee of AED {plan.price.toFixed(2)} will be charged from your next salary date.</p>
                                                        </div>
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handlePlanChange(originalIndex)}>
                                                        Confirm
                                                    </AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </div>
        </main>
    );
}
