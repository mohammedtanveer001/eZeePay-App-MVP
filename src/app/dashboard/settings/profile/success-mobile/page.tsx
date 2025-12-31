
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);


export default function MobileSuccessPage() {
    const router = useRouter();
    const [mobileNumber, setMobileNumber] = useState('');
    const { toast } = useToast();

    const handleRequestOtp = () => {
        if (mobileNumber.length !== 9) {
            toast({
                variant: 'destructive',
                title: 'Invalid Number',
                description: 'Please enter a valid 9-digit mobile number.',
            });
            return;
        }
        const params = new URLSearchParams({ mobileNumber: `+971${mobileNumber}` });
        router.push(`/dashboard/settings/profile/otp?${params.toString()}`);
    }

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col items-center justify-center text-center p-6">
                <CheckCircle2 className="h-24 w-24 text-green-500 mb-6" />
                <h1 className="text-2xl font-bold text-gray-800">Identity Verified!</h1>
                <p className="text-muted-foreground mt-2 mb-8">You can now update your mobile number.</p>

                <Card className="w-full bg-white text-left">
                    <CardContent className="p-4">
                       <div className="space-y-2">
                            <Label htmlFor="new-mobile">New Mobile Number</Label>
                             <div className="flex items-center gap-2">
                                <div className="flex items-center gap-2 border rounded-md px-3 h-12 bg-gray-100">
                                    <UaeFlagIcon />
                                    <span className="font-bold">+971</span>
                                </div>
                                <Input 
                                    id="new-mobile" 
                                    type="tel"
                                    maxLength={9}
                                    placeholder="5X XXX XXXX"
                                    className="h-12 text-lg"
                                    value={mobileNumber}
                                    onChange={(e) => setMobileNumber(e.target.value.replace(/[^0-9]/g, ''))}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="mt-auto w-full pt-8 space-y-2">
                     <Button size="lg" className="w-full" onClick={handleRequestOtp}>
                        Request OTP & Update
                    </Button>
                    <Button size="lg" variant="outline" className="w-full" onClick={() => router.push('/dashboard/settings/profile')}>
                        Cancel
                    </Button>
                </div>
            </div>
        </main>
    );
}
