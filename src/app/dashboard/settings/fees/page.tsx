'use client';

import Link from 'next/link';
import { ChevronLeft, Home, Landmark, Globe, Users, FileText, CreditCard, Briefcase, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const feeCategories = [
    {
        title: 'Transfers',
        icon: Landmark,
        items: [
            { service: 'International Transfer', fee: 'AED 15.00' },
            { service: 'Local Bank Transfer', fee: 'AED 10.00' },
            { service: 'eZ to eZ Transfer', fee: 'AED 1.05' },
        ],
    },
    {
        title: 'Account & Subscriptions',
        icon: FileText,
        items: [
            { service: 'Monthly Subscription', fee: 'AED 5.25' },
            { service: 'ILOE Subscription', fee: 'No processing fee' },
            { service: 'Account Statement Download', fee: 'AED 25.00 (+5% VAT)' },
        ],
    },
     {
        title: 'Card Services',
        icon: CreditCard,
        items: [
            { service: 'New Card Application', fee: 'AED 28.50 (+5% VAT)' },
            { service: 'ATM Decline Fee', fee: 'AED 2.10' },
            { service: 'Balance Enquiry', fee: 'AED 1.05' },
        ],
    },
    {
        title: 'Other Services',
        icon: Globe,
        items: [
            { service: 'Mobile Top-Up (Local & Intl.)', fee: 'AED 1.00' },
            { service: 'Salary Advance (up to AED 200)', fee: 'AED 20.00 (Fixed)' },
            { service: 'Salary Advance (above AED 200)', fee: '10% of advance amount' },
        ]
    }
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
                    <Card className="border-none shadow-none">
                        <CardHeader>
                            <CardTitle>Schedule of Charges</CardTitle>
                            <CardDescription>All fees are transparent and listed below.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Accordion type="multiple" className="w-full space-y-2">
                                {feeCategories.map((category) => {
                                    const Icon = category.icon;
                                    return (
                                        <AccordionItem key={category.title} value={category.title} className="bg-gray-50 rounded-lg border px-4">
                                            <AccordionTrigger className="py-4 text-left font-bold text-base hover:no-underline">
                                                <div className="flex items-center gap-3">
                                                    <Icon className="h-5 w-5 text-primary" />
                                                    {category.title}
                                                </div>
                                            </AccordionTrigger>
                                            <AccordionContent>
                                                <div className="space-y-3 pt-2">
                                                    {category.items.map((item) => (
                                                        <div key={item.service} className="flex justify-between items-center text-sm">
                                                            <p className="text-muted-foreground">{item.service}</p>
                                                            <p className="font-semibold text-right">{item.fee}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </AccordionContent>
                                        </AccordionItem>
                                    )
                                })}
                            </Accordion>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
