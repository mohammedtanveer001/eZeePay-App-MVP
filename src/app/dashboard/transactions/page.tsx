'use client';

import Link from 'next/link';
import { ArrowDownCircle, Briefcase, ChevronLeft, CreditCard, FileText, Rocket, Send, Smartphone, Users, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BottomNavBar } from '@/components/bottom-nav-bar';

const transactions = [
    { id: '1', icon: 'SalaryReceived', description: 'Salary Received', subDescription: null, amount: '+ AED 1200.00', time: '01 Jul 2024' },
    { id: '2', icon: 'MTU', description: 'Etisalat Mobile Top-up', subDescription: 'Fee: AED 1.00', amount: '- AED 101.00', time: '02 Jul 2024' },
    { id: '3', icon: 'P2PSend', description: 'Sent to Ahmed', subDescription: 'eZ to eZ', amount: '- AED 150.00', time: '03 Jul 2024' },
    { id: '4', icon: 'OnlineTransaction', description: 'Amazon.ae Purchase', subDescription: null, amount: '- AED 350.00', time: '04 Jul 2024' },
    { id: '5', icon: 'P2PReceive', description: 'Received from Fatima', subDescription: 'eZ to eZ', amount: '+ AED 200.00', time: '05 Jul 2024' },
    { id: '6', icon: 'MoneyTransfer', description: 'International Transfer', subDescription: 'Fee: AED 15.00', amount: '- AED 1015.00', time: '06 Jul 2024' },
    { id: '7', icon: 'SalaryAdvance', description: 'Salary Advance Taken', subDescription: 'Fee: AED 50.00', amount: '+ AED 500.00', time: '07 Jul 2024' },
    { id: '8', icon: 'CardTransaction', description: 'Carrefour Hypermarket', subDescription: null, amount: '- AED 275.50', time: '08 Jul 2024' },
    { id: '9', icon: 'ILOE', description: 'ILOE Insurance Purchase', subDescription: null, amount: '- AED 5.00', time: '09 Jul 2024' },
    { id: '10', icon: 'DeclineFee', description: 'ATM Cash Withdrawal Decline Fee', subDescription: 'Fee: AED 2.10', amount: '- AED 2.10', time: '10 Jul 2024' },
    { id: '11', icon: 'SubscriptionFee', description: 'Monthly Subscription Fee', subDescription: null, amount: '- AED 5.25', time: '11 Jul 2024' },
    { id: '12', icon: 'P2PReceive', description: 'Received from Omar', subDescription: 'eZ to eZ', amount: '+ AED 50.00', time: '12 Jul 2024' },
    { id: '13', icon: 'MTU', description: 'Du Mobile Top-up', subDescription: 'Fee: AED 1.00', amount: '- AED 26.00', time: '13 Jul 2024' },
    { id: '14', icon: 'OnlineTransaction', description: 'Noon.com Purchase', subDescription: null, amount: '- AED 120.75', time: '14 Jul 2024' },
    { id: '15', icon: 'MoneyTransfer', description: 'International Transfer', subDescription: 'Fee: AED 15.00', amount: '- AED 515.00', time: '15 Jul 2024' },
    { id: '16', icon: 'P2PSend', description: 'Sent to Aisha', subDescription: 'eZ to eZ', amount: '- AED 300.00', time: '16 Jul 2024' },
    { id: '17', icon: 'CardTransaction', description: 'Starbucks Coffee', subDescription: null, amount: '- AED 25.00', time: '17 Jul 2024' },
    { id: '18', icon: 'DeclineFee', description: 'ATM Cash Withdrawal Decline Fee', subDescription: 'Fee: AED 2.10', amount: '- AED 2.10', time: '18 Jul 2024' },
    { id: '19', icon: 'P2PReceive', description: 'Received from Yusuf', subDescription: 'eZ to eZ', amount: '+ AED 100.00', time: '19 Jul 2024' },
    { id: '20', icon: 'OnlineTransaction', description: 'Talabat Order', subDescription: null, amount: '- AED 85.00', time: '20 Jul 2024' },
];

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

export default function TransactionsPage() {
    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold text-center flex-grow -ml-10">
                        All Transactions
                    </h1>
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
                                        <div className="flex justify-between text-xs text-gray-500 leading-tight">
                                            <span>{tx.time}</span>
                                            {tx.subDescription && (
                                                <span className="font-medium">{tx.subDescription}</span>
                                            )}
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
