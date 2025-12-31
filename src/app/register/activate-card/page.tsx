'use client';

import { useState, useRef, ChangeEvent, KeyboardEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { Toaster } from '@/components/ui/toaster';

export default function ActivateCardPage() {
    const [last4, setLast4] = useState<string[]>(['', '', '', '']);
    const router = useRouter();
    const { toast } = useToast();
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleContinue = () => {
        if (last4.join('').length === 4 && /^\d{4}$/.test(last4.join(''))) {
            router.push('/register/set-pin');
        } else {
            toast({ variant: 'destructive', title: 'Invalid Input', description: 'Please enter the last 4 digits of your card.' });
        }
    };
    
    const handleDigitChange = (index: number, value: string, state: string[], setState: (val: string[]) => void) => {
        if (/^\d?$/.test(value)) {
            const newState = [...state];
            newState[index] = value;
            setState(newState);

            if (value && index < 3) {
                inputRefs.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>, state: string[]) => {
        if (e.key === 'Backspace' && !state[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/register/verify-eid">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Activate Card
                    </h1>
                    <div className="w-10"></div>
                </header>

                <div className="flex-grow p-6 flex flex-col">
                    <div className="mb-8">
                        <Progress value={90} className="w-full" />
                        <p className="text-center text-sm mt-2 text-muted-foreground">Step 4 of 5</p>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Activate Your Card</CardTitle>
                            <CardDescription>Enter the last 4 digits of your new eZeePay card.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex justify-center items-center gap-2">
                                {last4.map((digit, index) => (
                                    <Input
                                        key={index}
                                        ref={(el) => (inputRefs.current[index] = el)}
                                        type="tel"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => handleDigitChange(index, e.target.value, last4, setLast4)}
                                        onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => handleKeyDown(index, e, last4)}
                                        className="h-16 w-12 text-center text-2xl font-bold"
                                        inputMode="numeric"
                                        pattern="\d{1}"
                                    />
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
                 <div className="p-6 mt-auto border-t">
                    <Button onClick={handleContinue} className="w-full" size="lg">Continue</Button>
                </div>
            </div>
        </main>
    );
}
