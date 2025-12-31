'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import { ChevronLeft, Home, Calendar as CalendarIcon, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { transactions as defaultTransactions, Transaction } from '@/lib/transactions';
import { AccountStatement } from '@/components/account-statement';

const STATEMENT_FEE = 25;
const VAT_RATE = 0.05;

export default function StatementPage() {
    const accountOpeningDate = new Date(2024, 6, 1); // July 1, 2024
    const [fromDate, setFromDate] = useState<Date | undefined>(accountOpeningDate);
    const [toDate, setToDate] = useState<Date | undefined>(new Date());
    const { toast } = useToast();
    const statementRef = useRef<HTMLDivElement>(null);
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    const vatAmount = STATEMENT_FEE * VAT_RATE;
    const totalAmount = STATEMENT_FEE + vatAmount;

    const handleDownload = () => {
        if (!fromDate || !toDate) {
            toast({
                variant: 'destructive',
                title: 'Date range not selected',
                description: 'Please select a valid date range.',
            });
            return;
        }

        const storedTransactions = sessionStorage.getItem('transactions');
        const allTransactions: Transaction[] = storedTransactions ? JSON.parse(storedTransactions) : defaultTransactions;

        const filteredTransactions = allTransactions.filter(tx => {
            const txDate = new Date(tx.time);
            return txDate >= fromDate && txDate <= toDate;
        });

        setTransactions(filteredTransactions);

        toast({
            title: 'Statement Download Initiated',
            description: `Your statement is being generated. AED ${totalAmount.toFixed(2)} has been charged.`,
        });

        // Use a timeout to allow the state to update and the hidden component to render
        setTimeout(() => {
            if (!statementRef.current) return;

            html2canvas(statementRef.current, { scale: 3 }).then((canvas) => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                pdf.save(`account-statement-${format(fromDate, 'yyyy-MM-dd')}-to-${format(toDate, 'yyyy-MM-dd')}.pdf`);
            });
        }, 500);
    }

    return (
        <main className="flex justify-center bg-gray-100">
             {/* Hidden component for PDF generation */}
            <div className="absolute -z-10 -left-[10000px] top-0">
                <div ref={statementRef} className="w-[80mm]">
                   {fromDate && toDate && <AccountStatement transactions={transactions} fromDate={fromDate} toDate={toDate} />}
                </div>
            </div>
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/settings">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Account Statement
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
                            <CardTitle>Select Date Range</CardTitle>
                            <CardDescription>Choose the period for your account statement.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4">
                           <div className="space-y-2">
                                <p className="text-sm font-medium">From</p>
                                <Popover>
                                    <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full justify-start text-left font-normal h-12",
                                            !fromDate && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {fromDate ? format(fromDate, "LLL dd, y") : <span>Pick a date</span>}
                                    </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={fromDate}
                                        onSelect={setFromDate}
                                        disabled={(d) => d < accountOpeningDate || d > (toDate || new Date())}
                                        initialFocus
                                    />
                                    </PopoverContent>
                                </Popover>
                           </div>
                           <div className="space-y-2">
                                <p className="text-sm font-medium">To</p>
                                <Popover>
                                    <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full justify-start text-left font-normal h-12",
                                            !toDate && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {toDate ? format(toDate, "LLL dd, y") : <span>Pick a date</span>}
                                    </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={toDate}
                                        onSelect={setToDate}
                                        disabled={(d) => d < (fromDate || accountOpeningDate) || d > new Date()}
                                        initialFocus
                                    />
                                    </PopoverContent>
                                </Popover>
                           </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Fee Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Statement Fee</span>
                                <span className="font-semibold">AED {STATEMENT_FEE.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">5% VAT</span>
                                <span className="font-semibold">AED {vatAmount.toFixed(2)}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-base">
                                <span>Total to be charged</span>
                                <span className="font-semibold text-primary">AED {totalAmount.toFixed(2)}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="p-4 mt-auto border-t bg-white">
                    <Button size="lg" className="w-full" onClick={handleDownload} disabled={!fromDate || !toDate}>
                         <Download className="mr-2 h-5 w-5" />
                        Download Statement
                    </Button>
                </div>
            </div>
        </main>
    );
}