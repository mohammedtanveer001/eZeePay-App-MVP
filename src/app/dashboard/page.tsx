'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowDownCircle, ArrowRightLeft, Briefcase, CreditCard, FileText, MessageSquare, Smartphone, Send, Plus, Minus, Rocket, Users, XCircle, Bell, Lock, ShieldCheck, Landmark } from 'lucide-react';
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
import { transactions as defaultTransactions, Transaction } from '@/lib/transactions';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';

const actionItems = [
    { icon: Rocket, label: 'International transfer', href: '/dashboard/international-transfer' },
    { icon: Briefcase, label: 'Salary Advance', href: '/dashboard/salary-advance' },
    { icon: Smartphone, label: 'Mobile Top up', href: '/dashboard/mobile-topup' },
    { icon: Users, label: 'eZ to eZ', href: '/dashboard/p2p-transfer' },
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

const calculateInitialBalance = (transactions: Transaction[]): number => {
    return transactions.reduce((balance, tx) => {
        const amount = parseFloat(tx.amount.replace(/AED|[+-]/g, '').trim());
        const fee = tx.fee ? parseFloat(tx.fee.replace('AED', '').trim()) : 0;
        
        if (tx.amount.startsWith('+')) {
            return balance + amount;
        } else {
            return balance - (amount + fee);
        }
    }, 0);
};


export default function DashboardPage() {
  const [accountBalance, setAccountBalance] = useState(0);
  const [savingsBalance, setSavingsBalance] = useState(950);
  const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);
  const [isWithdrawMoneyOpen, setIsWithdrawMoneyOpen] = useState(false);
  const [transferAmount, setTransferAmount] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>(defaultTransactions);
  const { toast } = useToast();

  const [isCardLocked, setIsCardLocked] = useState(false);
  const [isCardOrdered, setIsCardOrdered] = useState(false);
  const [isCardActivated, setIsCardActivated] = useState(false);
  
  useEffect(() => {
    const sessionInitialized = sessionStorage.getItem('sessionInitialized');

    if (!sessionInitialized) {
        sessionStorage.clear();
        
        const initialAccountBalance = calculateInitialBalance(defaultTransactions);
        setAccountBalance(initialAccountBalance);
        sessionStorage.setItem('accountBalance', String(initialAccountBalance));

        const initialSavingsBalance = 950;
        setSavingsBalance(initialSavingsBalance);
        sessionStorage.setItem('savingsBalance', String(initialSavingsBalance));

        sessionStorage.setItem('transactions', JSON.stringify(defaultTransactions));
        setTransactions(defaultTransactions);

        sessionStorage.setItem('sessionInitialized', 'true');
    } else {
        const cardStatus = sessionStorage.getItem('cardStatus');
        if (cardStatus) {
            const { locked, ordered, activated } = JSON.parse(cardStatus);
            setIsCardLocked(locked);
            setIsCardOrdered(ordered);
            setIsCardActivated(activated);
        }

        const storedAccountBalance = sessionStorage.getItem('accountBalance');
        if (storedAccountBalance) {
            setAccountBalance(parseFloat(storedAccountBalance));
        }

        const storedSavingsBalance = sessionStorage.getItem('savingsBalance');
        if (storedSavingsBalance) {
            setSavingsBalance(parseFloat(storedSavingsBalance));
        }

        const storedTransactions = sessionStorage.getItem('transactions');
        if (storedTransactions) {
            setTransactions(JSON.parse(storedTransactions));
        }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateBalances = (newAccountBalance: number, newSavingsBalance: number) => {
    setAccountBalance(newAccountBalance);
    setSavingsBalance(newSavingsBalance);
    sessionStorage.setItem('accountBalance', String(newAccountBalance));
    sessionStorage.setItem('savingsBalance', String(newSavingsBalance));
  };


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
    updateBalances(accountBalance - amount, savingsBalance + amount);
    toast({
      title: 'Transfer Successful',
      description: `AED ${amount.toFixed(2)} has been moved to your savings pot.`,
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
        description: 'You do not have enough funds in your savings pot.',
      });
      return;
    }
    updateBalances(accountBalance + amount, savingsBalance - amount);
    toast({
      title: 'Withdrawal Successful',
      description: `AED ${amount.toFixed(2)} has been moved to your main account.`,
    });
    setTransferAmount('');
    setIsWithdrawMoneyOpen(false);
  };

  const hasFee = (tx: Transaction) => {
    return tx.fee && parseFloat(tx.fee.replace('AED', '').trim()) > 0;
  }
  
  const totalBalance = accountBalance + savingsBalance;

  return (
    <main className="flex justify-center bg-gray-100">
      <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
        <Toaster />
        <div className="flex-grow overflow-y-auto pb-24">
          {/* Blue Header Section */}
          <div className="bg-[#0e1a64] p-4 text-white">
              {/* Header */}
              <header className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <Link href="/dashboard/settings">
                    <Avatar>
                      <AvatarImage src="https://picsum.photos/seed/1/40/40" />
                      <AvatarFallback>M</AvatarFallback>
                    </Avatar>
                  </Link>
                  <p className="font-bold text-lg">Hi Mariam!</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/dashboard/notifications">
                            <div className="relative h-10 w-10 flex items-center justify-center">
                                <Bell className="h-6 w-6 text-white" />
                                <span className="absolute top-1 right-1 h-3 w-3 rounded-full bg-red-500 border-2 border-[#0e1a64]"></span>
                            </div>
                        </Link>
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-full bg-white/10" asChild>
                        <Link href="/dashboard/chat">
                            <div className="relative h-10 w-10 flex items-center justify-center">
                                <MessageSquare className="h-6 w-6 text-white" />
                            </div>
                        </Link>
                    </Button>
                </div>
              </header>

                <div className="text-center mb-4">
                    <p className="text-sm opacity-80">Total Balance</p>
                    <p className="text-3xl font-bold">AED {totalBalance.toFixed(2)}</p>
                </div>

              {/* Balance Tabs */}
              <Tabs defaultValue="account" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-blue-900/50">
                  <TabsTrigger value="account" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white">Account</TabsTrigger>
                  <TabsTrigger value="savings" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white">Savings Pot</TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                  <Card className="bg-white text-[#0e1a64] shadow-lg rounded-xl mt-4">
                      <CardContent className="p-4">
                      <p className="text-sm opacity-80">Your Account balance is:</p>
                      <p className="text-2xl font-bold">AED {accountBalance.toFixed(2)}</p>
                      {isCardLocked && (
                          <div className="mt-2 flex items-center justify-between gap-2 text-red-600 bg-red-100 p-2 rounded-lg">
                            <div className="flex items-center gap-2">
                                <Lock className="h-5 w-5" />
                                <p className="text-sm font-semibold">Your card is locked.</p>
                            </div>
                            <Button asChild variant="link" className="text-red-600 h-auto p-0 font-bold">
                                <Link href="/dashboard/card-controls">Manage</Link>
                            </Button>
                          </div>
                      )}
                      </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="savings">
                  <Card className="bg-white text-[#0e1a64] shadow-lg rounded-xl mt-4">
                      <CardContent className="p-4 space-y-3">
                        <div>
                          <p className="text-sm opacity-80">Savings Pot balance</p>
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
        
          {/* Activate Card */}
          <div className={cn(!isCardOrdered || isCardActivated ? "p-2" : "p-4")}>
            {isCardOrdered && !isCardActivated && (
                <Card className="bg-red-50 border-red-200">
                    <CardContent className="p-4 flex flex-col items-start gap-3">
                    <div className="flex items-center gap-3">
                        <ShieldCheck className="h-8 w-8 text-red-600" />
                        <div>
                        <h3 className="font-bold text-red-800">
                            When your new card has arrived!
                        </h3>
                        <p className="text-sm text-red-700">
                            Activate it to start using it.
                        </p>
                        </div>
                    </div>
                    <Button
                        asChild
                        className="bg-[#00bf63] hover:bg-[#00bf63]/90 text-white w-full mt-2"
                    >
                        <Link href="/dashboard/activate-card">Activate</Link>
                    </Button>
                    </CardContent>
                </Card>
            )}
          </div>

          {/* Send Money Card */}
          <div className="px-4">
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
                  {transactions.slice(0, 5).map((tx) => (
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
                          <p className={`font-bold text-sm ml-4 whitespace-nowrap ${tx.amount.startsWith('-') ? 'text-gray-800' : 'text-green-500'}`}>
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
            <SheetTitle>Add to Savings Pot</SheetTitle>
            <SheetDescription>
              Transfer money from your main account to your savings pot.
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
            <SheetTitle>Withdraw from Savings Pot</SheetTitle>
            <SheetDescription>
              Transfer money from your savings pot to your main account.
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
