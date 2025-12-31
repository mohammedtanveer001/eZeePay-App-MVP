
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Home, Info, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const MONTHLY_SALARY = 1200;
const ADVANCE_PERCENTAGE = 0.50; // 50%
const FIXED_FEE = 20;
const PERCENTAGE_FEE_RATE = 0.075;
const FIXED_FEE_THRESHOLD = 200;


export default function SalaryAdvancePage() {
    const [eligibleAmount, setEligibleAmount] = useState(0);
    const [advanceAmount, setAdvanceAmount] = useState(0);
    const router = useRouter();

    useEffect(() => {
        const today = new Date();
        const currentDay = today.getDate();
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        
        const proratedSalary = (MONTHLY_SALARY / daysInMonth) * currentDay;
        const calculatedEligibleAmount = Math.floor(proratedSalary * ADVANCE_PERCENTAGE);
        
        setEligibleAmount(calculatedEligibleAmount);
        setAdvanceAmount(calculatedEligibleAmount);
    }, []);

    const handleSliderChange = (value: number[]) => {
        setAdvanceAmount(value[0]);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        if (value >= 0 && value <= eligibleAmount) {
            setAdvanceAmount(value);
        }
    };
    
    const fee = advanceAmount <= FIXED_FEE_THRESHOLD ? FIXED_FEE : advanceAmount * PERCENTAGE_FEE_RATE;
    const totalDeducted = advanceAmount + fee;

    const handleConfirm = () => {
        const params = new URLSearchParams({
            advanceAmount: advanceAmount.toString(),
            fee: fee.toFixed(2),
            totalDeducted: totalDeducted.toFixed(2),
        });
        router.push(`/dashboard/salary-advance/confirmation?${params.toString()}`);
    }


    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Salary Advance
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
                            <CardTitle className="flex items-center gap-2">
                                <Briefcase />
                                Salary Advance
                            </CardTitle>
                            <CardDescription>Get a portion of your salary instantly when you need it.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">You are eligible for up to</p>
                                <p className="text-3xl font-bold text-primary">AED {eligibleAmount.toFixed(2)}</p>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                        <span className="font-bold text-lg">AED</span>
                                    </div>
                                    <Input 
                                        type="number"
                                        inputMode="decimal"
                                        value={advanceAmount}
                                        onChange={handleInputChange}
                                        className="h-20 text-4xl font-bold text-right pr-4 no-spinner"
                                    />
                               </div>
                                <Slider 
                                    value={[advanceAmount]}
                                    onValueChange={handleSliderChange}
                                    max={eligibleAmount}
                                    step={1}
                                />
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>AED 0</span>
                                    <span>AED {eligibleAmount.toFixed(2)}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-50">
                        <CardHeader>
                           <CardTitle className="text-base">Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Amount to be credited</span>
                                <span className="font-medium">AED {advanceAmount.toFixed(2)}</span>
                            </div>
                             <div className="flex justify-between">
                                <span className="text-muted-foreground">Fee</span>
                                <span className="font-medium">AED {fee.toFixed(2)}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-base">
                                <span>Amount to be deducted from next salary</span>
                                <span>AED {totalDeducted.toFixed(2)}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                
                 <div className="p-4 mt-auto border-t bg-white">
                    <Button size="lg" className="w-full" disabled={advanceAmount <= 0} onClick={handleConfirm}>
                        Confirm
                    </Button>
                    <p className="text-xs text-muted-foreground mt-2 text-center flex items-center justify-center gap-1">
                        <Info className="h-3 w-3"/>
                        The amount will be credited to your account instantly.
                    </p>
                </div>
            </div>
        </main>
    );
}
