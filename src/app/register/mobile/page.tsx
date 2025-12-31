'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);

export default function RegisterMobilePage() {
    const [mobileNumber, setMobileNumber] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleContinue = () => {
        if (mobileNumber.length !== 9) {
            setError('Please enter a valid 9-digit mobile number.');
        } else {
            setError('');
            const params = new URLSearchParams({ mobileNumber: `+971${mobileNumber}` });
            router.push(`/register/otp?${params.toString()}`);
        }
    };

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/register/verify-eid">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Registration
                    </h1>
                     <div className="w-10"></div>
                </header>
                
                <div className="flex-grow p-6 flex flex-col">
                    <div className="mb-8">
                        <Progress value={50} className="w-full" />
                        <p className="text-center text-sm mt-2 text-muted-foreground">Step 2 of 5</p>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Enter your mobile number</CardTitle>
                            <CardDescription>We'll send a verification code to this number.</CardDescription>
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
                                        onChange={(e) => setMobileNumber(e.target.value.replace(/[^0-9]/g, ''))}
                                        maxLength={9}
                                    />
                                </div>
                                {error && <p className="text-red-500 text-xs px-1 pt-1">{error}</p>}
                            </div>
                        </CardContent>
                    </Card>
                </div>
                
                 <div className="p-6 mt-auto border-t">
                    <Button onClick={handleContinue} size="lg" className="w-full">
                        Continue
                    </Button>
                </div>
            </div>
        </main>
    );
}
