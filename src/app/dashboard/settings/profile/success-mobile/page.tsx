'use client';

import { useRouter } from 'next/navigation';
import { CheckCircle2, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function MobileSuccessPage() {
    const router = useRouter();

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
                                <div className="p-3 bg-gray-100 rounded-md">
                                    <Smartphone className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <Input id="new-mobile" placeholder="Enter new number" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="mt-auto w-full pt-8 space-y-2">
                     <Button size="lg" className="w-full" onClick={() => router.push('/dashboard/settings/profile')}>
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
