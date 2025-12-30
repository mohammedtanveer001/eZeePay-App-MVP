'use client';

import Link from 'next/link';
import { ChevronLeft, Lock, Unlock, CreditCard, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';

const controlOptions = [
    { label: 'Lock Card', icon: Lock, action: () => console.log('Lock Card') },
    { label: 'Unlock Card', icon: Unlock, action: () => console.log('Unlock Card') },
    { label: 'Apply for New Card', icon: CreditCard, action: () => console.log('Apply New Card') },
    { label: 'Set/Reset PIN', icon: KeyRound, action: () => console.log('Set PIN') },
];

export default function CardControlsPage() {
    const [isCardLocked, setIsCardLocked] = useState(false);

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
                        Card Controls
                    </h1>
                </header>

                <div className="flex-grow p-6 overflow-y-auto pb-24">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Debit Card</CardTitle>
                                <span className={cn(
                                    "text-sm font-semibold",
                                    isCardLocked ? 'text-red-500' : 'text-green-500'
                                )}>
                                    {isCardLocked ? 'Locked' : 'Active'}
                                </span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-3">
                                    {isCardLocked ? <Lock className="h-6 w-6 text-red-500" /> : <Unlock className="h-6 w-6 text-green-500" />}
                                    <span className="font-medium">Lock Card</span>
                                </div>
                                <Switch checked={isCardLocked} onCheckedChange={setIsCardLocked} />
                           </div>

                           <Button variant="outline" className="w-full justify-start gap-3">
                                <CreditCard />
                                Apply for a New Card
                           </Button>
                           <Button variant="outline" className="w-full justify-start gap-3">
                                <KeyRound />
                                Set / Reset PIN
                           </Button>
                        </CardContent>
                    </Card>
                </div>

                <BottomNavBar />
            </div>
        </main>
    );
}
