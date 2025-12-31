
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);

const operators = {
    '50': 'Etisalat', '54': 'Etisalat', '56': 'Etisalat',
    '52': 'Du', '55': 'Du', '58': 'Du'
};

type Operator = 'Etisalat' | 'Du' | 'Unknown';

const plans = {
    Etisalat: {
        Data: [
            { id: 1, name: '1GB Data', price: 29, validity: '30 Days' },
            { id: 2, name: '5GB Data', price: 99, validity: '30 Days' },
        ],
        Flexi: [
            { id: 3, name: 'Flexi 55', price: 55, validity: '28 Days' },
            { id: 4, name: 'Flexi 100', price: 100, validity: '28 Days' },
        ],
    },
    Du: {
        Data: [
            { id: 5, name: '2GB Data', price: 49, validity: '30 Days' },
            { id: 6, name: '10GB Data', price: 149, validity: '30 Days' },
        ],
        Flexi: [
            { id: 7, name: 'Power Plan 60', price: 60, validity: '28 Days' },
            { id: 8, name: 'Power Plan 120', price: 120, validity: '28 Days' },
        ],
    }
};

type Plan = {
    id: number;
    name: string;
    price: number;
    validity: string;
};

export default function LocalTopupPage() {
    const [mobileNumber, setMobileNumber] = useState('');
    const [mobileNumberError, setMobileNumberError] = useState('');
    const [step, setStep] = useState(1);
    const [operator, setOperator] = useState<Operator>('Unknown');
    const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
    const router = useRouter();
    const { toast } = useToast();

    const handleNumberChange = (value: string) => {
        const num = value.replace(/[^0-9]/g, '');
        setMobileNumber(num);
        setMobileNumberError('');
        if (num.length >= 2) {
            const prefix = num.substring(0, 2);
            const foundOperator = (operators as any)[prefix] as Operator | undefined;
            if (foundOperator) {
                setOperator(foundOperator);
            } else {
                setOperator('Unknown');
            }
        } else {
            setOperator('Unknown');
        }
    };

    const handleContinue = () => {
        if (mobileNumber.length !== 9) {
            setMobileNumberError('Please enter a valid 9-digit UAE mobile number.');
            return;
        }
        if (operator === 'Unknown') {
            setMobileNumberError('Could not determine the operator for this number.');
            return;
        }
        setStep(2);
    };
    
    const handlePlanSelect = (plan: Plan) => {
        setSelectedPlan(plan);
        
        const params = new URLSearchParams({
            mobileNumber: `+971${mobileNumber}`,
            operator,
            planName: plan.name,
            price: String(plan.price),
            validity: plan.validity,
        });

        router.push(`/dashboard/mobile-topup/confirmation?${params.toString()}`);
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
                        Local Mobile Top-Up
                    </h1>
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 space-y-4">
                    {step === 1 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Enter Mobile Number</CardTitle>
                                <CardDescription>Enter the local UAE number to top-up.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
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
                                            value={mobileNumber}
                                            onChange={(e) => handleNumberChange(e.target.value)}
                                            maxLength={9}
                                        />
                                    </div>
                                    {mobileNumberError && <p className="text-red-500 text-xs px-1 pt-1">{mobileNumberError}</p>}
                                    {operator !== 'Unknown' && !mobileNumberError && <p className="text-sm text-muted-foreground pt-2">Operator detected: <span className="font-bold text-primary">{operator}</span></p>}
                                </div>
                                <Button onClick={handleContinue} className="w-full mt-4" size="lg">Continue</Button>
                            </CardContent>
                        </Card>
                    )}

                    {step === 2 && operator !== 'Unknown' && (
                        <div className="space-y-4">
                             <div className="p-3 rounded-lg bg-gray-100">
                                <p className="text-sm text-muted-foreground">Mobile recharge for:</p>
                                <p className="font-bold text-lg text-gray-800">+971 {mobileNumber}</p>
                                <p className="text-sm font-semibold text-primary">{operator}</p>
                            </div>
                            <Tabs defaultValue="Data" className="w-full">
                                <TabsList className="grid w-full grid-cols-2 bg-gray-200">
                                    <TabsTrigger value="Data" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">Data</TabsTrigger>
                                    <TabsTrigger value="Flexi" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">Flexi</TabsTrigger>
                                </TabsList>
                                <TabsContent value="Data">
                                    <div className="space-y-2 pt-2">
                                        {plans[operator].Data.map(plan => (
                                            <Card key={plan.id} className="cursor-pointer hover:bg-gray-50" onClick={() => handlePlanSelect(plan)}>
                                                <CardContent className="p-4 flex justify-between items-center">
                                                    <div>
                                                        <p className="font-bold">{plan.name}</p>
                                                        <p className="text-sm text-muted-foreground">Validity: {plan.validity}</p>
                                                    </div>
                                                    <Button variant="outline">AED {plan.price.toFixed(2)}</Button>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </TabsContent>
                                <TabsContent value="Flexi">
                                     <div className="space-y-2 pt-2">
                                        {plans[operator].Flexi.map(plan => (
                                            <Card key={plan.id} className="cursor-pointer hover:bg-gray-50" onClick={() => handlePlanSelect(plan)}>
                                                <CardContent className="p-4 flex justify-between items-center">
                                                    <div>
                                                        <p className="font-bold">{plan.name}</p>
                                                        <p className="text-sm text-muted-foreground">Validity: {plan.validity}</p>
                                                    </div>
                                                    <Button variant="outline">AED {plan.price.toFixed(2)}</Button>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </TabsContent>
                            </Tabs>
                            <Button variant="link" onClick={() => setStep(1)} className="w-full">Change Number</Button>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
