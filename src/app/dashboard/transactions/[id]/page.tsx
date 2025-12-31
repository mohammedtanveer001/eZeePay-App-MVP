'use client';

import Link from 'next/link';
import { use, useEffect, useState, useRef } from 'react';
import { ChevronLeft, CheckCircle, HelpCircle, XCircle, Home, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { transactions as defaultTransactions, Transaction } from '@/lib/transactions';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { TransactionReceipt } from '@/components/transaction-receipt';

export default function TransactionDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [transaction, setTransaction] = useState<Transaction | undefined>(undefined);
    const receiptRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const storedTransactions = sessionStorage.getItem('transactions');
        const allTransactions = storedTransactions ? JSON.parse(storedTransactions) : defaultTransactions;
        setTransaction(allTransactions.find((tx: Transaction) => tx.id === id));
    }, [id]);

    const handleDownloadReceipt = () => {
        if (!receiptRef.current || !transaction) return;

        html2canvas(receiptRef.current, { scale: 3 }).then((canvas) => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`receipt-${transaction.id}.pdf`);
        });
    };

    if (!transaction) {
        return (
            <main className="flex justify-center bg-gray-100">
                <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                    <Toaster />
                    <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                        <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                            <Link href="/dashboard/transactions">
                                <ChevronLeft className="h-8 w-8 text-white" />
                            </Link>
                        </Button>
                        <h1 className="text-xl font-bold">
                            Transaction Not Found
                        </h1>
                        <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                            <Link href="/dashboard">
                                <Home className="h-6 w-6 text-white" />
                            </Link>
                        </Button>
                    </header>
                    <div className="flex-grow p-6 text-center">
                        <p>The requested transaction could not be found.</p>
                    </div>
                </div>
            </main>
        );
    }
    
    const isCompleted = transaction.status === 'Completed';

    const principalAmount = parseFloat(transaction.amount.replace(/AED|[+-]/g, '').trim());
    const fee = transaction.fee ? parseFloat(transaction.fee.replace('AED', '').trim()) : 0;
    const totalAmount = principalAmount + fee;

    const principalAmountString = `${transaction.amount.startsWith('+') ? '+' : '-'} AED ${principalAmount.toFixed(2)}`;
    const totalString = `${transaction.amount.startsWith('+') ? '+' : '-'} AED ${totalAmount.toFixed(2)}`;

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster/>
                {/* Hidden Receipt for PDF Generation */}
                <div className="absolute -z-10 -left-[10000px] top-0">
                     <div ref={receiptRef} className="w-[80mm]">
                       {transaction && <TransactionReceipt transaction={transaction} />}
                    </div>
                </div>
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/transactions">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Transaction Details
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 pb-24 overflow-y-auto">
                    <Card className="shadow-none border-none">
                        <CardContent className="p-6 text-center">
                            <p className={cn(
                                "text-3xl font-bold",
                                transaction.amount.startsWith('+') ? 'text-green-500' : 'text-gray-800'
                                )}>
                                {principalAmountString}
                            </p>
                            <p className="text-sm font-semibold text-gray-800 mt-2">{transaction.description}</p>
                            <div className={cn(
                                "mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium",
                                isCompleted ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                                )}>
                                {isCompleted ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                                {transaction.status}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-50">
                        <CardContent className="p-4 space-y-3 text-sm">
                            <div className="flex justify-between">
                                <p className="text-muted-foreground">Date & Time</p>
                                <p className="font-semibold text-gray-900">{transaction.time}</p>
                            </div>
                            <Separator />
                            <div className="flex justify-between">
                                <p className="text-muted-foreground">Reference Number</p>
                                <p className="font-semibold text-gray-900 break-all text-right">{transaction.id}</p>
                            </div>
                             <Separator />
                            <div className="flex justify-between">
                                <p className="text-muted-foreground">From</p>
                                <p className="font-semibold text-gray-900">{transaction.from}</p>
                            </div>
                             <Separator />
                             <div className="flex justify-between">
                                <p className="text-muted-foreground">To</p>
                                <p className="font-semibold text-gray-900">{transaction.to}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-50 mt-4">
                        <CardContent className="p-4 space-y-3 text-sm">
                             <div className="flex justify-between">
                                <p className="text-muted-foreground">Amount</p>
                                <p className="font-semibold text-gray-900">{principalAmountString}</p>
                            </div>
                            {fee > 0 && (
                                <>
                                <Separator />
                                <div className="flex justify-between">
                                    <p className="text-muted-foreground">Fee</p>
                                    <p className="font-semibold text-gray-900">{transaction.fee}</p>
                                </div>
                                </>
                            )}
                             <Separator />
                            <div className="flex justify-between">
                                <p className="text-muted-foreground font-bold">Total</p>
                                <p className="font-bold text-gray-900">{totalString}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="pt-6 grid grid-cols-2 gap-2">
                        <Button variant="outline" className="w-full justify-center gap-2" onClick={handleDownloadReceipt}>
                            <Download className="h-5 w-5" />
                            Download Receipt
                        </Button>
                        <Button variant="outline" className="w-full justify-center gap-2" asChild>
                            <Link href="/dashboard/chat">
                                <HelpCircle className="h-5 w-5" />
                                Need Help?
                            </Link>
                        </Button>
                    </div>

                </div>
            </div>
        </main>
    );
}
