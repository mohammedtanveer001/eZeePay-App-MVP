'use client';

import { useState, useRef, ChangeEvent, KeyboardEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { Toaster } from '@/components/ui/toaster';

type Step = 'setPin' | 'confirmPin';

export default function SetPinPage() {
    const [step, setStep] = useState<Step>('setPin');
    const [pin, setPin] = useState<string[]>(['', '', '', '']);
    const [confirmPin, setConfirmPin] = useState<string[]>(['', '', '', '']);
    const [showPin, setShowPin] = useState(false);
    const { toast } = useToast();
    const router = useRouter();
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleNext = () => {
        if (step === 'setPin') {
            if (pin.join('').length === 4 && /^\d{4}$/.test(pin.join(''))) {
                inputRefs.current = [];
                setStep('confirmPin');
            } else {
                toast({ variant: 'destructive', title: 'Invalid PIN', description: 'Your PIN must be 4 digits.' });
            }
        } else if (step === 'confirmPin') {
            if (pin.join('') === confirmPin.join('')) {
                // In a real app, this would be a secure API call.
                // For the prototype, we'll just go to success.
                router.push('/register/success');
            } else {
                toast({ variant: 'destructive', title: 'PINs do not match', description: 'Please try setting your PIN again.' });
                setConfirmPin(['', '', '', '']);
                setPin(['', '', '', '']);
                inputRefs.current = [];
                setStep('setPin');
            }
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

    const renderPinInputs = (state: string[], setState: (val: string[]) => void) => (
        <div className="flex justify-center items-center gap-2">
            {state.map((digit, index) => (
                <Input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type={showPin ? 'text' : 'password'}
                    maxLength={1}
                    value={digit}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => handleDigitChange(index, e.target.value, state, setState)}
                    onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => handleKeyDown(index, e, state)}
                    className="h-16 w-12 text-center text-2xl font-bold"
                    inputMode="numeric"
                    pattern="\d{1}"
                />
            ))}
        </div>
    );

    const renderContent = () => {
        if (step === 'setPin') {
            return (
                <Card>
                    <CardHeader>
                        <CardTitle>Set Your PIN</CardTitle>
                        <CardDescription>Choose a 4-digit PIN for your card. Do not share this with anyone.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {renderPinInputs(pin, setPin)}
                    </CardContent>
                </Card>
            );
        }
        
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Confirm Your PIN</CardTitle>
                    <CardDescription>Please re-enter your 4-digit PIN to confirm.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {renderPinInputs(confirmPin, setConfirmPin)}
                </CardContent>
            </Card>
        );
    };

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/register/activate-card">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Set Card PIN
                    </h1>
                     <div className="w-10"></div>
                </header>

                <div className="flex-grow p-6 flex flex-col">
                    <div className="mb-8">
                        <Progress value={100} className="w-full" />
                         <p className="text-center text-sm mt-2 text-muted-foreground">Step 5 of 5</p>
                    </div>
                    {renderContent()}
                     <div className="flex items-center space-x-2 pt-4">
                        <Button variant="ghost" size="sm" onClick={() => setShowPin(!showPin)}>
                            {showPin ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                            {showPin ? 'Hide' : 'Show'} PIN
                        </Button>
                    </div>
                </div>
                 <div className="p-6 mt-auto border-t">
                    <Button onClick={handleNext} className="w-full" size="lg">
                        {step === 'setPin' ? 'Confirm PIN' : 'Activate Card'}
                    </Button>
                </div>
            </div>
        </main>
    );
}
