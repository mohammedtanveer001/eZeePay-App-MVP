'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Home, Calendar as CalendarIcon, ScanLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

export default function UpdateEidPage() {
    const [eidNumber, setEidNumber] = useState('784-1990-1234567-8');
    const [expiryDate, setExpiryDate] = useState<Date | undefined>(new Date());
    const router = useRouter();
    const { toast } = useToast();

    const handleContinue = () => {
        if (!eidNumber || !expiryDate) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please enter all details to proceed.',
            });
            return;
        }
        router.push('/dashboard/settings/profile/verify?flow=eid');
    }

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/settings/profile">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Update Emirates ID
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Scan New Emirates ID</CardTitle>
                            <CardDescription>Enter your new Emirates ID number and expiry date.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="eid">Emirates ID Number</Label>
                                <Input id="eid" value={eidNumber} onChange={(e) => setEidNumber(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>New Expiry Date</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full justify-start text-left font-normal h-12",
                                            !expiryDate && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {expiryDate ? format(expiryDate, "LLL dd, yyyy") : <span>Pick a date</span>}
                                    </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={expiryDate}
                                        onSelect={setExpiryDate}
                                        disabled={(date) => date < new Date()}
                                        initialFocus
                                    />
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <Button onClick={handleContinue} className="w-full">
                                <ScanLine className="mr-2 h-5 w-5" />
                                Open Camera & Verify
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
