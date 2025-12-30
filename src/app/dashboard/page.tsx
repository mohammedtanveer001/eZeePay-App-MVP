'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowDownCircle, ArrowRightLeft, Briefcase, CreditCard, FileText, MessageSquare, Smartphone, Send, Plus, Minus, Rocket, Users, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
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
];

const actionItems = [
    { icon: Rocket, label: 'International transfer', href: '/dashboard/international-transfer' },
    { icon: Smartphone, label: 'Mobile Top up', href: '#' },
    { icon: Briefcase, label: 'Salary Advance', href: '#' },
    { icon: FileText, label: 'ILOE Insurance', href: '#' },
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

  const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
  );
  
  const IndiaFlagIcon = () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 9 6" className="rounded-sm">
          <rect width="9" height="2" fill="#FF9933"/>
          <rect width="9" height="2" y="2" fill="#FFFFFF"/>
          <rect width="9" height="2" y="4" fill="#138808"/>
          <circle cx="4.5" cy="3" r="0.8" fill="#000080"/>
      </svg>
  );


export default function DashboardPage() {
  const [accountBalance, setAccountBalance] = useState(1200);
  const [savingsBalance, setSavingsBalance] = useState(950);
  const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);
  const [isWithdrawMoneyOpen, setIsWithdrawMoneyOpen] = useState(false);
  const [transferAmount, setTransferAmount] = useState('');
  const { toast } = useToast();

  const handleAddMoney = () => {
    const amount = parseFloat(transferAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        variant: 'destructive',
        title: 'Invalid Amount',
        description: 'Please enter a valid positive number.',
      });
      return;
    }
    if (amount > accountBalance) {
      toast({
        variant: 'destructive',
        title: 'Insufficient Funds',
        description: 'You do not have enough funds in your account.',
      });
      return;
    }
    setAccountBalance(accountBalance - amount);
    setSavingsBalance(savingsBalance + amount);
    toast({
      title: 'Transfer Successful',
      description: `AED ${amount.toFixed(2)} has been moved to your savings.`,
    });
    setTransferAmount('');
    setIsAddMoneyOpen(false);
  };

  const handleWithdrawMoney = () => {
    const amount = parseFloat(transferAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        variant: 'destructive',
        title: 'Invalid Amount',
        description: 'Please enter a valid positive number.',
      });
      return;
    }
    if (amount > savingsBalance) {
      toast({
        variant: 'destructive',
        title: 'Insufficient Funds',
        description: 'You do not have enough funds in your savings.',
      });
      return;
    }
    setSavingsBalance(savingsBalance - amount);
    setAccountBalance(accountBalance + amount);
    toast({
      title: 'Withdrawal Successful',
      description: `AED ${amount.toFixed(2)} has been moved to your main account.`,
    });
    setTransferAmount('');
    setIsWithdrawMoneyOpen(false);
  };

  return (
    <main className="flex justify-center bg-gray-100">
      <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
        <div className="flex-grow overflow-y-auto pb-24">
          {/* Blue Header Section */}
          <div className="bg-[#0e1a64] p-4 text-white">
              {/* Header */}
              <header className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/1/40/40" />
                    <AvatarFallback>M</AvatarFallback>
                  </Avatar>
                  <p className="font-bold text-lg">Hi Mariam!</p>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/dashboard/chat">
                    <div className="relative h-8 w-8">
                      <MessageSquare className="absolute -left-1 -top-1 h-10 w-10 text-white" />
                      <MessageSquare className="absolute left-1 top-1 h-10 w-10 text-white/50 fill-white/50" />
                    </div>
                  </Link>
                </Button>
              </header>

              {/* Balance Tabs */}
              <Tabs defaultValue="account" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-blue-900/50">
                  <TabsTrigger value="account" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white">Account</TabsTrigger>
                  <TabsTrigger value="savings" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white">Savings</TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                  <Card className="bg-white text-[#0e1a64] shadow-lg rounded-xl mt-4">
                      <CardContent className="p-4">
                      <p className="text-sm opacity-80">Account balance</p>
                      <p className="text-2xl font-bold">AED {accountBalance.toFixed(2)}</p>
                      </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="savings">
                  <Card className="bg-white text-[#0e1a64] shadow-lg rounded-xl mt-4">
                      <CardContent className="p-4 space-y-3">
                        <div>
                          <p className="text-sm opacity-80">Savings balance</p>
                          <p className="text-2xl font-bold">AED {savingsBalance.toFixed(2)}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={() => setIsAddMoneyOpen(true)} className="w-full bg-primary/10 text-primary hover:bg-primary/20">
                              <Plus className="h-5 w-5 mr-2" />
                              Add Money
                          </Button>
                          <Button onClick={() => setIsWithdrawMoneyOpen(true)} className="w-full bg-destructive/10 text-destructive hover:bg-destructive/20">
                              <Minus className="h-5 w-5 mr-2" />
                              Withdraw
                          </Button>
                        </div>
                      </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
          </div>

          {/* Send Money Card */}
          <div className="p-4">
            <Link href="/dashboard/international-transfer">
              <div className="bg-accent text-foreground rounded-xl p-4 flex items-center justify-between cursor-pointer">
                  <div>
                      <div className="flex items-center gap-2">
                          <p className="font-semibold">Send money to India</p>
                          <Badge className="bg-[#00bf63] text-[#0e1a64] hover:bg-[#00bf63]/90">Best Rate</Badge>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                          <UaeFlagIcon />
                          <p className="font-bold text-sm">1 AED</p>
                          <ArrowRightLeft className="h-4 w-4" />
                          <p className="font-bold text-sm">24.5 INR</p>
                          <IndiaFlagIcon />
                      </div>
                  </div>
                  <Button variant="default" size="icon" className="h-16 w-16 rounded-full bg-[#00bf63] hover:bg-[#00bf63]/90 flex flex-col items-center justify-center p-1">
                      <Rocket className="h-8 w-8" fill="#0e1a64" stroke="#0e1a64" />
                  </Button>
              </div>
            </Link>
          </div>

          {/* Action Icons */}
          <div className="p-4">
            <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-bold text-gray-800">All Features</h2>
                  <Link href="/dashboard/all-features" className="text-sm font-semibold text-[#00bf63]">
                      See All
                  </Link>
              </div>
            <div className="grid grid-cols-4 gap-4 text-center">
                {actionItems.map((item) => (
                    <Link href={item.href} key={item.label} className="flex flex-col items-center gap-2 cursor-pointer">
                        <Button variant="outline" size="icon" className="h-14 w-14 rounded-full bg-blue-50 border-blue-200">
                            <item.icon className="h-7 w-7 text-blue-800" />
                        </Button>
                        <p className="text-xs font-medium text-gray-700 text-center">{item.label}</p>
                    </Link>
                ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="flex-grow p-4">
              <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-bold text-gray-800">Recent Transactions</h2>
                  <Link href="/dashboard/transactions" className="text-sm font-semibold text-[#00bf63]">
                      See All
                  </Link>
              </div>
              <div className="space-y-4">
                  {transactions.slice(0, 10).map((tx) => (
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
        </div>

        <BottomNavBar />
      </div>

      {/* Add Money Sheet */}
      <Sheet open={isAddMoneyOpen} onOpenChange={setIsAddMoneyOpen}>
        <SheetContent side="bottom" className="w-full max-w-sm mx-auto rounded-t-2xl">
          <SheetHeader className="text-left">
            <SheetTitle>Add Money to Savings</SheetTitle>
            <SheetDescription>
              Transfer money from your main account to your savings.
            </SheetDescription>
          </SheetHeader>
          <div className="py-8">
            <Label htmlFor="amount-add" className="sr-only">
              Amount
            </Label>
            <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-6 text-2xl text-muted-foreground">AED</span>
                <Input
                  id="amount-add"
                  type="number"
                  inputMode="decimal"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  placeholder="0.00"
                  className="text-center text-3xl h-20 w-full rounded-lg bg-gray-100 no-spinner"
                />
            </div>
          </div>
          <SheetFooter className="grid grid-cols-2 gap-2 w-full">
            <SheetClose asChild>
              <Button type="button" variant="outline" size="lg" onClick={() => setTransferAmount('')}>
                Cancel
              </Button>
            </SheetClose>
            <Button type="submit" size="lg" onClick={handleAddMoney}>Transfer</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Withdraw Money Sheet */}
      <Sheet open={isWithdrawMoneyOpen} onOpenChange={setIsWithdrawMoneyOpen}>
        <SheetContent side="bottom" className="w-full max-w-sm mx-auto rounded-t-2xl">
          <SheetHeader className="text-left">
            <SheetTitle>Withdraw Money from Savings</SheetTitle>
            <SheetDescription>
              Transfer money from your savings to your main account.
            </SheetDescription>
          </SheetHeader>
          <div className="py-8">
            <Label htmlFor="amount-withdraw" className="sr-only">
              Amount
            </Label>
            <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-6 text-2xl text-muted-foreground">AED</span>
                <Input
                  id="amount-withdraw"
                  type="number"
                  inputMode="decimal"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  placeholder="0.00"
                  className="text-center text-3xl h-20 w-full rounded-lg bg-gray-100 no-spinner"
                />
            </div>
          </div>
          <SheetFooter className="grid grid-cols-2 gap-2 w-full">
            <SheetClose asChild>
              <Button type="button" variant="outline" size="lg" onClick={() => setTransferAmount('')}>
                Cancel
              </Button>
            </SheetClose>
            <Button type="submit" size="lg" onClick={handleWithdrawMoney}>Withdraw</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </main>
  );
}
