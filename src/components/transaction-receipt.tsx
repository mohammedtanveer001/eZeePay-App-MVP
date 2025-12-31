'use client';

import { Transaction } from '@/lib/transactions';
import { EzeePayLogo } from './ezeepay-logo';
import { Separator } from './ui/separator';
import { cn } from '@/lib/utils';
import { CheckCircle, XCircle } from 'lucide-react';

interface TransactionReceiptProps {
    transaction: Transaction;
}

export function TransactionReceipt({ transaction }: TransactionReceiptProps) {

    const principalAmount = parseFloat(transaction.amount.replace(/AED|[+-]/g, '').trim());
    const fee = transaction.fee ? parseFloat(transaction.fee.replace('AED', '').trim()) : 0;
    const totalAmount = principalAmount + fee;
    const isCredit = transaction.amount.startsWith('+');

    const principalAmountString = `${isCredit ? '+' : '-'} AED ${principalAmount.toFixed(2)}`;
    const totalString = `${isCredit ? '+' : '-'} AED ${totalAmount.toFixed(2)}`;
    const isCompleted = transaction.status === 'Completed';


    return (
        <div className="bg-white text-gray-800 font-sans p-8">
            <header className="flex justify-between items-center pb-4 border-b-2 border-gray-200">
                <div className="w-40">
                    <EzeePayLogo />
                </div>
                <div className="text-right">
                    <h2 className="text-2xl font-bold">Transaction Receipt</h2>
                    <p className="text-sm text-gray-500">eZeePay Payment Solution Provider LLC</p>
                    <p className="text-sm text-gray-500">Al Barsha, Dubai, United Arab Emirates</p>
                </div>
            </header>

            <section className="mt-8">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-gray-500 text-sm">Transaction</p>
                        <p className="font-bold text-lg">{transaction.description}</p>
                    </div>
                     <div className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium",
                        isCompleted ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        )}>
                        {isCompleted ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                        {transaction.status}
                    </div>
                </div>
                <div className="mt-2">
                    <p className="text-gray-500 text-sm">Transaction ID</p>
                    <p className="font-mono text-sm">{transaction.id}</p>
                </div>
                 <div className="mt-2">
                    <p className="text-gray-500 text-sm">Date & Time</p>
                    <p className="font-semibold">{transaction.time}</p>
                </div>
            </section>

            <Separator className="my-6" />

            <section>
                 <table className="w-full text-sm">
                    <tbody>
                        <tr className="border-b">
                            <td className="py-2 text-gray-500">From</td>
                            <td className="py-2 text-right font-semibold">{transaction.from}</td>
                        </tr>
                        <tr className="border-b">
                            <td className="py-2 text-gray-500">To</td>
                            <td className="py-2 text-right font-semibold">{transaction.to}</td>
                        </tr>
                    </tbody>
                </table>
            </section>
            
            <Separator className="my-6" />

            <section>
                 <table className="w-full text-sm">
                    <tbody>
                        <tr>
                            <td className="py-1 text-gray-500">Amount</td>
                            <td className="py-1 text-right font-mono">{principalAmountString}</td>
                        </tr>
                       {fee > 0 && (
                         <tr>
                            <td className="py-1 text-gray-500">Fee</td>
                            <td className="py-1 text-right font-mono">{transaction.fee}</td>
                        </tr>
                       )}
                        <tr className="border-t-2 font-bold">
                            <td className="pt-4 text-base">Total Amount</td>
                            <td className="pt-4 text-right font-mono text-base">{totalString}</td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <footer className="mt-12 text-center text-xs text-gray-400">
                <p>Thank you for using eZeePay.</p>
                <p>This is a computer-generated receipt and does not require a signature.</p>
            </footer>
        </div>
    );
}
