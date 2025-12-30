'use client';

import { useState, useRef, ChangeEvent, KeyboardEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, CheckCircle, CreditCard, KeyRound, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

type Step = 'enterDigits' | 'setPin' | 'confirmPin' | 'success';

export default function ActivateCardPage() {
    const [step, setStep] = useState<Step>('enterDigits');
    const [last4, setLast4] = useState<string[]>(['', '', '', '']);
    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [showPin, setShowPin] = useState(false);
    const [showConfirmPin, setShowConfirmPin] = useState(false);
    const { toast } = useToast();
    const router = useRouter();
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const progressValue = {
        enterDigits: 25,
        setPin: 50,
        confirmPin: 75,
        success: 100,
    };

    const handleNext = () => {
        if (step === 'enterDigits') {
            if (last4.join('').length === 4 && /^\d{4}$/.test(last4.join(''))) {
                setStep('setPin');
            } else {
                toast({ variant: 'destructive', title: 'Invalid Input', description: 'Please enter the last 4 digits of your card.' });
            }
        } else if (step === 'setPin') {
            if (pin.length === 4 && /^\d{4}$/.test(pin)) {
                setStep('confirmPin');
            } else {
                toast({ variant: 'destructive', title: 'Invalid PIN', description: 'Your PIN must be 4 digits.' });
            }
        } else if (step === 'confirmPin') {
            if (pin === confirmPin) {
                // Simulate API call
                sessionStorage.setItem('cardStatus', JSON.stringify({ locked: false, ordered: false, activated: true }));
                setStep('success');
            } else {
                toast({ variant: 'destructive', title: 'PINs Do Not Match', description: 'Please re-enter your PIN.' });
                setConfirmPin('');
            }
        }
    };
    
    const handleDigitChange = (index: number, value: string) => {
        if (/^\d?$/.test(value)) {
            const newLast4 = [...last4];
            newLast4[index] = value;
            setLast4(newLast4);

            // Move to next input
            if (value && index < 3) {
                inputRefs.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !last4[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const renderContent = () => {
        switch (step) {
            case 'enterDigits':
                return (
                    <Card>
                        <CardHeader>
                            <CardTitle>Activate Your Card</CardTitle>
                            <CardDescription>Enter the last 4 digits of your new card.</CardDescription>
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
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => handleDigitChange(index, e.target.value)}
                                        onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => handleKeyDown(index, e)}
                                        className="h-16 w-12 text-center text-2xl font-bold"
                                        inputMode="numeric"
                                        pattern="\d{1}"
                                    />
                                ))}
                            </div>
                            <Button onClick={handleNext} className="w-full">Continue</Button>
                        </CardContent>
                    </Card>
                );
            case 'setPin':
                return (
                    <Card>
                        <CardHeader>
                            <CardTitle>Set Your PIN</CardTitle>
                            <CardDescription>Choose a 4-digit PIN for your card.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="relative">
                                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input
                                    type={showPin ? 'text' : 'password'}
                                    inputMode="numeric"
                                    maxLength={4}
                                    placeholder="4-digit PIN"
                                    className="pl-10 pr-12 text-lg tracking-widest"
                                    value={pin}
                                    onChange={(e) => setPin(e.target.value.slice(0, 4))}
                                />
                                 <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 text-muted-foreground" onClick={() => setShowPin(!showPin)}>
                                    {showPin ? <EyeOff /> : <Eye />}
                                </Button>
                            </div>
                            <Button onClick={handleNext} className="w-full">Set PIN</Button>
                        </CardContent>
                    </Card>
                );
            case 'confirmPin':
                return (
                    <Card>
                        <CardHeader>
                            <CardTitle>Confirm Your PIN</CardTitle>
                            <CardDescription>Please re-enter your 4-digit PIN.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="relative">
                                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input
                                    type={showConfirmPin ? 'text' : 'password'}
                                    inputMode="numeric"
                                    maxLength={4}
                                    placeholder="Confirm PIN"
                                    className="pl-10 pr-12 text-lg tracking-widest"
                                    value={confirmPin}
                                    onChange={(e) => setConfirmPin(e.target.value.slice(0, 4))}
                                />
                                 <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 text-muted-foreground" onClick={() => setShowConfirmPin(!showConfirmPin)}>
                                    {showConfirmPin ? <EyeOff /> : <Eye />}
                                </Button>
                            </div>
                            <Button onClick={handleNext} className="w-full">Activate Card</Button>
                        </CardContent>
                    </Card>
                );
            case 'success':
                return (
                    <div className="text-center flex flex-col items-center justify-center h-full">
                        <CheckCircle className="h-20 w-20 text-green-500 mb-4" />
                        <h2 className="text-2xl font-bold">Card Activated!</h2>
                        <p className="text-muted-foreground mt-2">Your new card is ready to use.</p>
                        <Button onClick={() => router.push('/dashboard')} className="mt-8 w-full">Back to Dashboard</Button>
                    </div>
                );
        }
    };

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold text-center flex-grow -ml-10">
                        Activate Card
                    </h1>
                </header>

                <div className="flex-grow p-6 flex flex-col">
                    {step !== 'success' && (
                        <div className="mb-8">
                            <Progress value={progressValue[step]} className="w-full" />
                        </div>
                    )}
                    {renderContent()}
                </div>
            </div>
        </main>
    );
}