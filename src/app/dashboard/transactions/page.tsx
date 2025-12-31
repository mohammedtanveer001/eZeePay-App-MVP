
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowDownCircle, Briefcase, ChevronLeft, CreditCard, FileText, Rocket, Send, Smartphone, Users, XCircle, Landmark, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import { transactions as defaultTransactions, Transaction } from '@/lib/transactions';
import { Toaster } from '@/components/ui/toaster';

const TransactionIcon = ({ icon }: { icon: string }) => {
    const className = "h-6 w-6";
    switch (icon) {
        case 'SalaryReceived':
            return <ArrowDownCircle className={`${className} text-green-500`} />;
        case 'MTU':
            return <Smartphone className={`${className} text-blue-500`} />;
        case 'P2PSend':
            return <Send className={`${className} text-red-500`} />;
        case 'P2PReceive':
            return <Users className={`${className} text-green-500`} />;
        case 'OnlineTransaction':
            return <CreditCard className={`${className} text-purple-500`} />;
        case 'MoneyTransfer':
            return <Rocket className={`${className} text-blue-500`} />;
        case 'LocalTransfer':
            return <Landmark className={`${className} text-blue-500`} />;
        case 'SalaryAdvance':
            return <Briefcase className={`${className} text-yellow-600`} />;
        case 'CardTransaction':
            return <CreditCard className={`${className} text-indigo-500`} />;
        case 'ILOE':
            return <FileText className={`${className} text-cyan-500`} />;
        case 'DeclineFee':
        case 'SubscriptionFee':
            return <XCircle className={`${className} text-red-500`} />;
        default:
            return null;
    }
};

const hasFee = (tx: Transaction) => {
    return tx.fee && parseFloat(tx.fee.replace('AED', '').trim()) > 0;
}

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    useEffect(() => {
        const storedTransactions = sessionStorage.getItem('transactions');
        if (storedTransactions) {
            setTransactions(JSON.parse(storedTransactions));
        } else {
            setTransactions(defaultTransactions);
            sessionStorage.setItem('transactions', JSON.stringify(defaultTransactions));
        }
    }, []);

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
                        All Transactions
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 overflow-y-auto pb-24">
                    <div className="space-y-4">
                        {transactions.map((tx) => (
                             <Link href={`/dashboard/transactions/${tx.id}`} key={tx.id} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded-lg">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-gray-100 rounded-full">
                                        <TransactionIcon icon={tx.icon} />
                                    </div>
                                    <div className="flex-grow">
                                        <p className="font-semibold text-gray-700 text-sm leading-tight">{tx.description}</p>
                                        {tx.subDescription && (
                                            <p className="text-xs font-medium text-gray-500 leading-tight">{tx.subDescription}</p>
                                        )}
                                        {hasFee(tx) && (
                                            <p className="text-xs text-gray-500 leading-tight">Fee: {tx.fee}</p>
                                        )}
                                        <div className="flex justify-between text-xs text-gray-500 leading-tight">
                                            <span>{tx.time}</span>
                                        </div>
                                    </div>
                                </div>
                                <p className={`font-bold text-sm ml-4 whitespace-nowrap ${tx.amount.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>
                                    {tx.amount}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
                 <BottomNavBar />
            </div>
        </main>
    );
}
