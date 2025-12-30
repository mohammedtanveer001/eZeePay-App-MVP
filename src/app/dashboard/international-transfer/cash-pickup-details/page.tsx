'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CashPickupDetailsPage() {
    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/international-transfer">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold text-center flex-grow -ml-10">
                        Cash Pickup Details
                    </h1>
                </header>
                
                <div className="flex-grow p-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Cash Pickup</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>Cash pickup account details form will be here.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
