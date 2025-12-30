import { ArrowRightLeft, Briefcase, FileText, MessageCircle, MobileIcon, Send, Smartphone, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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
  return (
    <main className="flex justify-center bg-gray-100">
      <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center p-4 bg-white">
          <div className="flex items-center gap-2">
            <Avatar>
              <AvatarImage src="https://picsum.photos/seed/1/40/40" />
              <AvatarFallback>M</AvatarFallback>
            </Avatar>
            <div>
                <p className="text-sm text-gray-500">Welcome Back</p>
                <p className="font-bold text-lg text-gray-800">Mariam!</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <MessageCircle className="h-6 w-6 text-gray-600" />
            </Button>
            <Button variant="ghost" size="icon">
              <UserCircle className="h-7 w-7 text-gray-600" />
            </Button>
          </div>
        </header>

        {/* Balance Card */}
        <div className="p-4">
          <Card className="bg-blue-900 text-white shadow-lg rounded-xl">
            <CardContent className="p-6">
              <p className="text-sm opacity-80">Account Balance</p>
              <p className="text-4xl font-bold">AED 12,345.67</p>
              <div className="mt-4 text-sm bg-blue-800/70 rounded-lg p-2 text-center">
                Live Rate: <span className="font-bold">AED 1 = INR 22.73</span>
              </div>
            </CardContent>
          </Card>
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
    </main>
  );
}
