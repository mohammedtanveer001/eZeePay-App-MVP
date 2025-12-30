'use client';

import { useState } from 'react';
import { ArrowRightLeft, Briefcase, FileText, MessageCircle, Smartphone, Send, Plus, Minus } from 'lucide-react';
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


const transactions = [
  { icon: 'Send', description: 'Sent to John Doe', amount: '- AED 250.00', time: '10:45 AM' },
  { icon: 'Mobile', description: 'Etisalat Mobile Top-up', amount: '- AED 50.00', time: 'Yesterday' },
  { icon: 'Received', description: 'Received from Jane Smith', amount: '+ AED 500.00', time: '2 days ago' },
];

const actionItems = [
    { icon: ArrowRightLeft, label: 'Money Transfer' },
    { icon: Smartphone, label: 'Mobile Top up' },
    { icon: Briefcase, label: 'Salary Advance' },
    { icon: FileText, label: 'ILOE Insurance' },
];

const TransactionIcon = ({ icon }: { icon: string }) => {
    switch (icon) {
      case 'Send':
        return <Send className="h-6 w-6 text-red-500" />;
      case 'Mobile':
        return <Smartphone className="h-6 w-6 text-blue-500" />;
      case 'Received':
        return <ArrowRightLeft className="h-6 w-6 text-green-500" />;
      default:
        return null;
    }
  };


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
              <Button variant="ghost" size="icon">
                  <MessageCircle className="h-8 w-8 text-white" />
              </Button>
            </header>

            {/* Balance Tabs */}
            <Tabs defaultValue="account" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-blue-900/50">
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="savings">Savings</TabsTrigger>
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

        {/* Live Rate */}
        <div className="p-3 bg-gray-200">
            <div className="text-sm bg-white rounded-lg p-2 text-center text-gray-800">
                Live Rate: <span className="font-bold">AED 1 = INR 24.5</span>
            </div>
        </div>

        {/* Action Icons */}
        <div className="grid grid-cols-4 gap-4 p-4 text-center">
            {actionItems.map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-2">
                    <Button variant="outline" size="icon" className="h-14 w-14 rounded-full bg-blue-50 border-blue-200">
                        <item.icon className="h-7 w-7 text-blue-800" />
                    </Button>
                    <p className="text-xs font-medium text-gray-700">{item.label}</p>
                </div>
            ))}
        </div>

        {/* Recent Transactions */}
        <div className="flex-grow p-4">
            <h2 className="text-lg font-bold text-gray-800 mb-2">Recent Transactions</h2>
            <div className="space-y-4">
                {transactions.map((tx, index) => (
                    <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-gray-100 rounded-full">
                                <TransactionIcon icon={tx.icon} />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-700">{tx.description}</p>
                                <p className="text-xs text-gray-500">{tx.time}</p>
                            </div>
                        </div>
                        <p className={`font-bold ${tx.amount.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>
                            {tx.amount}
                        </p>
                    </div>
                ))}
            </div>
        </div>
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
