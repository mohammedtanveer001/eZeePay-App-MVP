'use client';

import { useState, useRef, ChangeEvent, KeyboardEvent, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { Toaster } from '@/components/ui/toaster';

function OtpContent() {
    const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const mobileNumber = searchParams.get('mobileNumber');

    const handleOtpChange = (index: number, value: string) => {
        if (/^\d?$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            if (value && index < 5) {
                inputRefs.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = () => {
        const enteredOtp = otp.join('');
        if (enteredOtp.length === 6 && /^\d{6}$/.test(enteredOtp)) {
            // For demo, any 6 digit OTP is fine
            toast({
                title: 'Mobile Number Verified',
                description: 'Your mobile number has been successfully verified.',
            });
            router.push('/register/activate-card');
        } else {
            toast({
                variant: 'destructive',
                title: 'Invalid OTP',
                description: 'Please enter the complete 6-digit OTP.',
            });
        }
    };

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/register/mobile">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Verify Number
                    </h1>
                     <div className="w-10"></div>
                </header>

                 <div className="flex-grow p-6 flex flex-col">
                    <div className="mb-8">
                        <Progress value={60} className="w-full" />
                        <p className="text-center text-sm mt-2 text-muted-foreground">Step 3 of 5</p>
                    </div>
                    <Card>
                        <CardHeader className="text-center">
                            <CardTitle>Enter Verification Code</CardTitle>
                            <CardDescription>
                                We've sent a 6-digit code to your mobile number <br />
                                <span className="font-bold text-foreground">{mobileNumber}</span>
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex justify-center items-center gap-2">
                                {otp.map((digit, index) => (
                                    <Input
                                        key={index}
                                        ref={(el) => (inputRefs.current[index] = el)}
                                        type="tel"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => handleOtpChange(index, e.target.value)}
                                        onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => handleKeyDown(index, e)}
                                        className="h-14 w-10 text-center text-xl font-bold"
                                        inputMode="numeric"
                                        pattern="\d{1}"
                                    />
                                ))}
                            </div>
                            <div className="text-center text-sm">
                                Didn't receive the code?{' '}
                                <Button variant="link" className="p-0 h-auto">Resend</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="p-6 mt-auto border-t">
                    <Button onClick={handleVerify} className="w-full" size="lg">Verify & Continue</Button>
                </div>
            </div>
        </main>
    )
}

export default function RegisterOtpPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <OtpContent />
        </Suspense>
    );
}
