'use client';

import Link from 'next/link';
import { ChevronLeft, Home, Smartphone, Fingerprint, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ProfileSettingsPage() {
    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/settings">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Profile Information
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
                            <CardTitle>Update Mobile Number</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="current-mobile">Current Mobile Number</Label>
                                <div className="flex items-center gap-2">
                                    <div className="p-3 bg-gray-100 rounded-md">
                                        <Smartphone className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <Input id="current-mobile" value="+971 50 123 4567" readOnly className="bg-gray-100" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="new-mobile">New Mobile Number</Label>
                                <div className="flex items-center gap-2">
                                    <div className="p-3 bg-gray-100 rounded-md">
                                        <Smartphone className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <Input id="new-mobile" placeholder="Enter new number" />
                                </div>
                            </div>
                             <Button className="w-full">Request OTP</Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Update Emirates ID</CardTitle>
                            <CardDescription>Keep your information up to date.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="eid-number">Emirates ID Number</Label>
                                <div className="flex items-center gap-2">
                                    <div className="p-3 bg-gray-100 rounded-md">
                                        <Fingerprint className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <Input id="eid-number" value="784-1990-1234567-8" readOnly className="bg-gray-100"/>
                                </div>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="eid-expiry">New Expiry Date</Label>
                                <div className="flex items-center gap-2">
                                    <div className="p-3 bg-gray-100 rounded-md">
                                        <Calendar className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <Input id="eid-expiry" type="date" />
                                </div>
                            </div>
                             <Button className="w-full">Submit for Verification</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
