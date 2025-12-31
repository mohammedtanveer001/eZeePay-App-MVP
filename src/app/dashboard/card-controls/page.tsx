'use client';

import Link from 'next/link';
import { ChevronLeft, Lock, Unlock, CreditCard, KeyRound, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Toaster } from '@/components/ui/toaster';

const CARD_FEE = 28.50;
const VAT_RATE = 0.05;

export default function CardControlsPage() {
    const [isCardLocked, setIsCardLocked] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        const cardStatus = sessionStorage.getItem('cardStatus');
        if (cardStatus) {
            setIsCardLocked(JSON.parse(cardStatus).locked);
        }
    }, []);
    
    const handleLockChange = (locked: boolean) => {
        setIsCardLocked(locked);
        const currentStatus = JSON.parse(sessionStorage.getItem('cardStatus') || '{}');
        sessionStorage.setItem('cardStatus', JSON.stringify({ ...currentStatus, locked }));
        toast({
            title: `Card ${locked ? 'Locked' : 'Unlocked'}`,
            description: `Your card has been successfully ${locked ? 'locked' : 'unlocked'}.`,
        });
    }

    const vatAmount = CARD_FEE * VAT_RATE;
    const totalAmount = CARD_FEE + vatAmount;

    const handleApplyForNewCard = () => {
        const currentBalance = parseFloat(sessionStorage.getItem('accountBalance') || '0');
        if (currentBalance >= totalAmount) {
            const newBalance = currentBalance - totalAmount;
            sessionStorage.setItem('accountBalance', String(newBalance));
            
            const currentStatus = JSON.parse(sessionStorage.getItem('cardStatus') || '{}');
            sessionStorage.setItem('cardStatus', JSON.stringify({ ...currentStatus, ordered: true, activated: false }));
            toast({
                title: "Application Submitted",
                description: `Your new card application has been received. AED ${totalAmount.toFixed(2)} has been deducted from your account.`,
            });
        } else {
            toast({
                variant: 'destructive',
                title: "Insufficient Funds",
                description: `You do not have enough funds to apply for a new card. Required: AED ${totalAmount.toFixed(2)}`,
            });
        }
    }

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Card Controls
                    </h1>
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                         <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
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
                                <Switch checked={isCardLocked} onCheckedChange={handleLockChange} />
                           </div>
                            <AlertDialog>
                               <AlertDialogTrigger asChild>
                                    <Button variant="outline" className="w-full justify-start gap-3">
                                        <CreditCard />
                                        Apply for a New Card
                                    </Button>
                               </AlertDialogTrigger>
                               <AlertDialogContent className="max-w-xs mx-auto">
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Confirm New Card Application</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            A fee will be charged for the new card. Please review the details below.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Card Fee</span>
                                            <span className="font-medium">AED {CARD_FEE.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">5% VAT</span>
                                            <span className="font-medium">AED {vatAmount.toFixed(2)}</span>
                                        </div>
                                        <Separator />
                                        <div className="flex justify-between font-bold text-base">
                                            <span>Total Amount</span>
                                            <span>AED {totalAmount.toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <AlertDialogFooter className="grid grid-cols-2 gap-2">
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={handleApplyForNewCard}>Confirm</AlertDialogAction>
                                    </AlertDialogFooter>
                               </AlertDialogContent>
                            </AlertDialog>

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
