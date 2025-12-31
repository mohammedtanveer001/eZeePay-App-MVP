'use client';

import { Transaction } from '@/lib/transactions';
import { EzeePayLogo } from './ezeepay-logo';
import { Separator } from './ui/separator';
import { format } from 'date-fns';

interface AccountStatementProps {
    transactions: Transaction[];
    fromDate: Date;
    toDate: Date;
}

export function AccountStatement({ transactions, fromDate, toDate }: AccountStatementProps) {
    let balance = 0;
    const statementTransactions = transactions.map(tx => {
        const amount = parseFloat(tx.amount.replace(/AED|[+-]/g, '').trim());
        const isCredit = tx.amount.startsWith('+');
        if (isCredit) {
            balance += amount;
        } else {
            balance -= amount;
        }
        return { ...tx, isCredit, amountValue: amount, runningBalance: balance };
    }).reverse(); // To show oldest first

    const openingBalance = 0; // Assuming we calculate from a zero opening balance for the period

    return (
        <div className="bg-white text-gray-800 font-sans p-8">
            <header className="flex justify-between items-center pb-4 border-b-2 border-gray-200">
                <div className="w-40">
                    <EzeePayLogo />
                </div>
                <div className="text-right">
                    <h2 className="text-2xl font-bold">Account Statement</h2>
                    <p className="text-sm text-gray-500">eZeePay Payment Solution Provider LLC</p>
                </div>
            </header>

            <section className="mt-8 text-sm">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-gray-500">Account Holder</p>
                        <p className="font-bold">Mariam Al Maktoum</p>
                    </div>
                    <div>
                        <p className="text-gray-500">Account Number</p>
                        <p className="font-bold">**** **** **** 1234</p>
                    </div>
                    <div>
                        <p className="text-gray-500">Statement Period</p>
                        <p className="font-bold">{format(fromDate, "dd MMM yyyy")} - {format(toDate, "dd MMM yyyy")}</p>
                    </div>
                     <div>
                        <p className="text-gray-500">Date Generated</p>
                        <p className="font-bold">{format(new Date(), "dd MMM yyyy")}</p>
                    </div>
                </div>
            </section>

            <section className="mt-8">
                <table className="w-full text-xs">
                    <thead className="border-b-2 border-t-2">
                        <tr>
                            <th className="py-2 text-left font-semibold">Date</th>
                            <th className="py-2 text-left font-semibold">Description</th>
                            <th className="py-2 text-right font-semibold">Debit</th>
                            <th className="py-2 text-right font-semibold">Credit</th>
                        </tr>
                    </thead>
                    <tbody>
                        {statementTransactions.map(tx => (
                            <tr key={tx.id} className="border-b">
                                <td className="py-2">{tx.time}</td>
                                <td className="py-2">{tx.description}</td>
                                <td className="py-2 text-right font-mono">
                                    {!tx.isCredit ? `AED ${tx.amountValue.toFixed(2)}` : ''}
                                </td>
                                <td className="py-2 text-right font-mono text-green-600">
                                    {tx.isCredit ? `AED ${tx.amountValue.toFixed(2)}` : ''}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
            
            <footer className="mt-12 text-center text-xs text-gray-400">
                <p>Thank you for using eZeePay.</p>
                <p>This is a computer-generated statement and does not require a signature.</p>
            </footer>
        </div>
    );
}
