
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';


const IndiaFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 9 6" className="rounded-sm">
        <rect width="9" height="2" fill="#FF9933"/>
        <rect width="9" height="2" y="2" fill="#FFFFFF"/>
        <rect width="9" height="2" y="4" fill="#138808"/>
        <circle cx="4.5" cy="3" r="0.8" fill="#000080"/>
    </svg>
);

const operators = ['Airtel', 'Jio', 'Vi (Vodafone Idea)', 'BSNL'];
type Operator = 'Airtel' | 'Jio' | 'Vi (Vodafone Idea)' | 'BSNL';

const plans = {
    Airtel: {
        "Credits": [
            { id: 10, name: 'Talktime AED 5', price: 5, validity: 'N/A' },
            { id: 11, name: 'Talktime AED 10', price: 10, validity: 'N/A' },
        ],
        "Data": [ 
            { id: 3, name: '15GB Data', price: 13, validity: 'Existing' } 
        ],
        "Combo": [
            { id: 1, name: '2GB/day', price: 12, validity: '28 Days' },
            { id: 2, name: '3GB/day', price: 15, validity: '56 Days' },
        ]
    },
    Jio: {
        "Credits": [
            { id: 12, name: 'Talktime AED 8', price: 8, validity: 'N/A' },
        ],
        "Data": [ 
            { id: 6, name: '30GB Data', price: 13, validity: '30 Days' } 
        ],
        "Combo": [
            { id: 4, name: '1.5GB/day', price: 10, validity: '28 Days' },
            { id: 5, name: '2GB/day + Disney+ Hotstar', price: 20, validity: '84 Days' },
        ]
    },
    'Vi (Vodafone Idea)': {
         "Credits": [
             { id: 13, name: 'Full Talktime AED 9', price: 9, validity: 'N/A' },
         ],
         "Data": [ 
             { id: 8, name: '50GB Data', price: 21, validity: '56 Days' } 
        ],
        "Combo": [
            { id: 7, name: 'Unlimited Calls + 1.5GB/day', price: 12, validity: '28 Days' },
        ]
    },
    BSNL: {
        "Credits": [],
        "Data": [],
        "Combo": [
            { id: 9, name: '1GB/day', price: 7, validity: '45 Days' },
        ]
    }
};

type Plan = {
    id: number;
    name: string;
    price: number;
    validity: string;
};

export default function InternationalTopupPage() {
    const [mobileNumber, setMobileNumber] = useState('');
    const [mobileNumberError, setMobileNumberError] = useState('');
    const [step, setStep] = useState(1);
    const [operator, setOperator] = useState<Operator>('Airtel');
    const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
    const router = useRouter();

    const handleNumberChange = (value: string) => {
        setMobileNumber(value.replace(/[^0-9]/g, ''));
        if (mobileNumberError) {
            setMobileNumberError('');
        }
    };

    const handleContinue = () => {
        if (mobileNumber.length !== 10) {
            setMobileNumberError('Please enter a valid 10-digit Indian mobile number.');
            return;
        }
        setMobileNumberError('');
        setStep(2);
    };
    
    const handlePlanSelect = (plan: Plan) => {
        setSelectedPlan(plan);
        
        const params = new URLSearchParams({
            mobileNumber: `+91${mobileNumber}`,
            operator,
            planName: plan.name,
            price: String(plan.price),
            validity: plan.validity,
        });

        router.push(`/dashboard/mobile-topup-international/confirmation?${params.toString()}`);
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
                        International Top-Up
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
                                <CardDescription>Enter the international number to top-up.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <div className="flex items-center gap-2 border rounded-md px-3 h-12 bg-gray-100">
                                                <IndiaFlagIcon />
                                                <span className="font-bold">+91</span>
                                            </div>
                                            <Input 
                                                id="mobile" 
                                                type="tel" 
                                                placeholder="Enter 10-digit number"
                                                className="h-12 text-lg"
                                                value={mobileNumber}
                                                onChange={e => handleNumberChange(e.target.value)}
                                                maxLength={10}
                                            />
                                        </div>
                                        {mobileNumberError && <p className="text-red-500 text-xs px-1 pt-1">{mobileNumberError}</p>}
                                    </div>
                                    <div className="pt-2">
                                        <p className="text-sm font-medium mb-2">Select Provider</p>
                                        <div className="grid grid-cols-2 gap-2">
                                            {operators.map(op => (
                                                <Button 
                                                    key={op} 
                                                    variant={operator === op ? 'default' : 'outline'}
                                                    onClick={() => setOperator(op as Operator)}
                                                    className={cn(
                                                        "justify-center h-12 text-sm",
                                                        operator === op && "bg-[#00bf63] hover:bg-[#00bf63]/90"
                                                    )}
                                                >
                                                    {op}
                                                </Button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <Button onClick={handleContinue} className="w-full mt-4" size="lg">Continue</Button>
                            </CardContent>
                        </Card>
                    )}

                    {step === 2 && (
                        <div className="space-y-4">
                             <div className="p-3 rounded-lg bg-gray-100">
                                <p className="text-sm text-muted-foreground">Mobile recharge for:</p>
                                <p className="font-bold text-lg text-gray-800">+91 {mobileNumber}</p>
                                <p className="text-sm font-semibold text-primary">{operator}</p>
                            </div>
                            <Tabs defaultValue="Combo" className="w-full">
                                <TabsList className="grid w-full grid-cols-3 bg-gray-200">
                                    <TabsTrigger value="Credits" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">Credits</TabsTrigger>
                                    <TabsTrigger value="Data" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">Data</TabsTrigger>
                                    <TabsTrigger value="Combo" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">Combo packs</TabsTrigger>
                                </TabsList>
                                <TabsContent value="Credits">
                                    <div className="space-y-2 pt-2">
                                        {(plans[operator].Credits.length > 0) ? (
                                            plans[operator].Credits.map(plan => (
                                                <Card key={plan.id} className="cursor-pointer hover:bg-gray-50" onClick={() => handlePlanSelect(plan)}>
                                                    <CardContent className="p-4 flex justify-between items-center">
                                                        <div>
                                                            <p className="font-bold">{plan.name}</p>
                                                            <p className="text-sm text-muted-foreground">Validity: {plan.validity}</p>
                                                        </div>
                                                        <Button variant="outline">AED {plan.price.toFixed(2)}</Button>
                                                    </CardContent>
                                                </Card>
                                            ))
                                        ) : (
                                            <p className="text-center text-muted-foreground pt-4">No credit plans available.</p>
                                        )}
                                    </div>
                                </TabsContent>
                                <TabsContent value="Data">
                                    <div className="space-y-2 pt-2">
                                         {(plans[operator].Data.length > 0) ? (
                                            plans[operator].Data.map(plan => (
                                                <Card key={plan.id} className="cursor-pointer hover:bg-gray-50" onClick={() => handlePlanSelect(plan)}>
                                                    <CardContent className="p-4 flex justify-between items-center">
                                                        <div>
                                                            <p className="font-bold">{plan.name}</p>
                                                            <p className="text-sm text-muted-foreground">Validity: {plan.validity}</p>
                                                        </div>
                                                        <Button variant="outline">AED {plan.price.toFixed(2)}</Button>
                                                    </CardContent>
                                                </Card>
                                            ))
                                        ) : (
                                            <p className="text-center text-muted-foreground pt-4">No data plans available.</p>
                                        )}
                                    </div>
                                </TabsContent>
                                 <TabsContent value="Combo">
                                    <div className="space-y-2 pt-2">
                                        {(plans[operator].Combo.length > 0) ? (
                                            plans[operator].Combo.map(plan => (
                                                <Card key={plan.id} className="cursor-pointer hover:bg-gray-50" onClick={() => handlePlanSelect(plan)}>
                                                    <CardContent className="p-4 flex justify-between items-center">
                                                        <div>
                                                            <p className="font-bold">{plan.name}</p>
                                                            <p className="text-sm text-muted-foreground">Validity: {plan.validity}</p>
                                                        </div>
                                                        <Button variant="outline">AED {plan.price.toFixed(2)}</Button>
                                                    </CardContent>
                                                </Card>
                                            ))
                                        ) : (
                                            <p className="text-center text-muted-foreground pt-4">No combo packs available.</p>
                                        )}
                                    </div>
                                </TabsContent>
                            </Tabs>
                            <Button variant="link" onClick={() => setStep(1)} className="w-full">Change Mobile Number or Operator</Button>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
