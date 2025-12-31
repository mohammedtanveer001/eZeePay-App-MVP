'use client';

import { useState, useEffect, MouseEvent, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Plus, Trash2, Banknote, Landmark, Smartphone, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Beneficiary } from '@/app/dashboard/international-transfer/page';
import { Toaster } from '@/components/ui/toaster';

const defaultBeneficiaries: Beneficiary[] = [
    { name: 'Mohammed Tanveer', details: 'SBI A/c # 20155798945', type: 'bank', ifsc: 'SBIN0015643' },
    { name: 'Mohammed Tanveer', details: 'mohammedtanveer005@ybl', type: 'upi'},
];

type DeliveryMethod = 'bank' | 'upi' | 'cash';

const ReceiverIcon = ({ type }: { type: DeliveryMethod }) => {
    switch (type) {
        case 'bank': return <Landmark className="h-5 w-5 text-blue-600" />;
        case 'upi': return <Smartphone className="h-5 w-5 text-green-600" />;
        case 'cash': return <Banknote className="h-5 w-5 text-purple-600" />;
        default: return null;
    }
};

function ReceiversContent() {
    const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
    const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('bank');
    const { toast } = useToast();
    const router = useRouter();
    const searchParams = useSearchParams();

    const sendAmount = searchParams.get('sendAmount');
    const receiveAmount = searchParams.get('receiveAmount');
    const initialDeliveryMethod = searchParams.get('deliveryMethod');


    useEffect(() => {
        const storedBeneficiaries = sessionStorage.getItem('beneficiaries');
        if (storedBeneficiaries) {
            setBeneficiaries(JSON.parse(storedBeneficiaries));
        } else {
            sessionStorage.setItem('beneficiaries', JSON.stringify(defaultBeneficiaries));
            setBeneficiaries(defaultBeneficiaries);
        }

        if (initialDeliveryMethod) {
            setDeliveryMethod(initialDeliveryMethod as DeliveryMethod);
        }

    }, [initialDeliveryMethod]);

    useEffect(() => {
        const newBeneficiaryName = searchParams.get('newBeneficiaryName');
        const newBeneficiaryDetails = searchParams.get('newBeneficiaryDetails');
        const newBeneficiaryType = searchParams.get('newBeneficiaryType');
        
        if (newBeneficiaryName && newBeneficiaryDetails && newBeneficiaryType) {
            const newBeneficiary: Beneficiary = {
                name: newBeneficiaryName,
                details: newBeneficiaryDetails,
                type: newBeneficiaryType as DeliveryMethod,
                ifsc: searchParams.get('newBeneficiaryIfsc') || undefined,
            };
            
            const exists = beneficiaries.some(b => b.details === newBeneficiary.details);
            if (!exists) {
                const updated = [...beneficiaries, newBeneficiary];
                setBeneficiaries(updated);
                sessionStorage.setItem('beneficiaries', JSON.stringify(updated));
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams]);

    const handleDeleteReceiver = (e: MouseEvent<HTMLButtonElement>, beneficiaryToDelete: Beneficiary) => {
        e.stopPropagation();
        const updatedBeneficiaries = beneficiaries.filter(b => b.details !== beneficiaryToDelete.details);
        setBeneficiaries(updatedBeneficiaries);
        sessionStorage.setItem('beneficiaries', JSON.stringify(updatedBeneficiaries));
        toast({
            title: 'Receiver Deleted',
            description: `${beneficiaryToDelete.name} has been removed from your list.`
        });
    };

    const getAddReceiverLink = () => {
        const params = new URLSearchParams();
        if (sendAmount) params.set('sendAmount', sendAmount);
        if (receiveAmount) params.set('receiveAmount', receiveAmount);

        let baseLink = '';
        switch (deliveryMethod) {
            case 'bank':
                baseLink = '/dashboard/international-transfer/add-bank-details';
                break;
            case 'upi':
                baseLink = '/dashboard/international-transfer/upi-details';
                break;
            case 'cash':
                baseLink = '/dashboard/international-transfer/cash-pickup-details';
                break;
            default:
                return '#';
        }
        return `${baseLink}?${params.toString()}`;
    };

    const handleSelectReceiver = (beneficiary: Beneficiary) => {
        const params = new URLSearchParams({
            beneficiaryName: beneficiary.name,
            beneficiaryDetails: beneficiary.details,
            deliveryMethod: beneficiary.type,
            exchangeRate: '24.5',
            fee: '15',
        });
        if (sendAmount) params.set('sendAmount', sendAmount);
        if (receiveAmount) params.set('receiveAmount', receiveAmount);
        if (beneficiary.ifsc) params.set('newBeneficiaryIfsc', beneficiary.ifsc);
        
        router.push(`/dashboard/international-transfer/confirmation?${params.toString()}`);
    }

    const filteredBeneficiaries = beneficiaries.filter(b => b.type === deliveryMethod);

    return (
        <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
            <Toaster />
            <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard/international-transfer">
                        <ChevronLeft className="h-8 w-8 text-white" />
                    </Link>
                </Button>
                <h1 className="text-xl font-bold">
                    Choose Receiver
                </h1>
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard">
                        <Home className="h-6 w-6 text-white" />
                    </Link>
                </Button>
            </header>
            
            <div className="flex flex-col flex-grow p-4 space-y-4">
                 <Tabs value={deliveryMethod} onValueChange={(value) => setDeliveryMethod(value as DeliveryMethod)} className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-gray-200">
                        <TabsTrigger value="bank" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">Bank transfer</TabsTrigger>
                        <TabsTrigger value="upi" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">UPI</TabsTrigger>
                        <TabsTrigger value="cash" className="data-[state=active]:bg-[#00bf63] data-[state=active]:text-white rounded-md">Cash pickup</TabsTrigger>
                    </TabsList>
                </Tabs>

                <div className="flex-grow space-y-2 pb-24 overflow-y-auto">
                    {filteredBeneficiaries.map((beneficiary, index) => (
                        <div 
                            key={`${beneficiary.details}-${index}`}
                            onClick={() => handleSelectReceiver(beneficiary)}
                            className="relative border rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-gray-50"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-100 rounded-full">
                                    <ReceiverIcon type={beneficiary.type} />
                                </div>
                                <div>
                                    <p className="font-bold text-sm">{beneficiary.name}</p>
                                    <p className="text-xs text-muted-foreground mt-1 truncate">{beneficiary.details}</p>
                                    {beneficiary.ifsc && <p className="text-xs text-muted-foreground">IFSC - {beneficiary.ifsc}</p>}
                                </div>
                            </div>
                            
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:bg-red-100 hover:text-red-600" onClick={(e) => e.stopPropagation()}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="max-w-xs mx-auto">
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Delete Receiver?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Are you sure you want to delete {beneficiary.name}? This action cannot be undone.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter className="grid grid-cols-2 gap-2">
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={(e) => handleDeleteReceiver(e, beneficiary)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    ))}

                    <Link href={getAddReceiverLink()} className="border border-dashed rounded-xl p-4 flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 text-primary font-semibold">
                        <Plus className="h-5 w-5" />
                        Add New Receiver
                    </Link>
                </div>
            </div>

            <BottomNavBar />
        </div>
    );
}

export default function ReceiversPage() {
    return (
        <main className="flex justify-center bg-gray-100">
            <Suspense fallback={<div>Loading...</div>}>
                <ReceiversContent />
            </Suspense>
        </main>
    );
}
