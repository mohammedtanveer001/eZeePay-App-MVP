'use client';

import Link from 'next/link';
import { ChevronLeft, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
                
                <div className="flex-grow p-4">
                     <div className="space-y-2 pt-2">
                        <h2 className="text-md font-bold text-gray-800">Choose Receiver</h2>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="border border-dashed rounded-xl p-3 flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-gray-50">
                                <div className="bg-gray-200 rounded-full p-1">
                                    <Plus className="h-5 w-5 text-gray-600" />
                                </div>
                                <p className="text-sm font-semibold text-center text-gray-600">Add Receiver</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
