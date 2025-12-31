'use client';

import Link from 'next/link';
import { ChevronLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const fees = [
    { service: 'Monthly Subscription', fee: 'AED 5.25' },
    { service: 'International Transfer', fee: 'AED 15.00' },
    { service: 'Local Bank Transfer', fee: 'AED 10.00' },
    { service: 'eZ to eZ Transfer', fee: 'AED 1.05' },
    { service: 'Mobile Top-Up (Local & Intl.)', fee: 'AED 1.00' },
    { service: 'Salary Advance (up to AED 200)', fee: 'AED 20.00 (Fixed)' },
    { service: 'Salary Advance (above AED 200)', fee: '10% of advance amount' },
    { service: 'ILOE Subscription', fee: 'No processing fee' },
    { service: 'Account Statement Download', fee: 'AED 25.00 (+5% VAT)' },
    { service: 'New Card Application', fee: 'AED 28.50 (+5% VAT)' },
    { service: 'ATM Decline Fee', fee: 'AED 2.10' },
];

export default function FeesPage() {
    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/settings">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold text-center flex-grow">
                        Fees &amp; Charges
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 overflow-y-auto">
                    <Card>
                        <CardHeader>
                            <CardTitle>Schedule of Charges</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Service</TableHead>
                                        <TableHead className="text-right">Fee</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {fees.map((item) => (
                                        <TableRow key={item.service}>
                                            <TableCell className="font-medium">{item.service}</TableCell>
                                            <TableCell className="text-right">{item.fee}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
