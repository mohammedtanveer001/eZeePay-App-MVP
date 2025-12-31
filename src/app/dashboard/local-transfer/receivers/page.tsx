'use client';

import { useState, useEffect, MouseEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Home, Landmark, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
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
import { LocalReceiver } from '../page';
import { Toaster } from '@/components/ui/toaster';

const defaultLocalReceivers: LocalReceiver[] = [
    { name: 'Mohammed Tanveer', bankName: 'Emirates NBD', iban: 'AE070331234567890123456' },
];

export default function LocalReceiversPage() {
    const [receivers, setReceivers] = useState<LocalReceiver[]>([]);
    const { toast } = useToast();
    const router = useRouter();

    useEffect(() => {
        const storedReceivers = sessionStorage.getItem('localReceivers');
        if (storedReceivers) {
            setReceivers(JSON.parse(storedReceivers));
        } else {
            setReceivers(defaultLocalReceivers);
        }
    }, []);

    const handleDeleteReceiver = (e: MouseEvent<HTMLButtonElement>, receiverToDelete: LocalReceiver) => {
        e.stopPropagation();
        const updatedReceivers = receivers.filter(r => r.iban !== receiverToDelete.iban);
        setReceivers(updatedReceivers);
        sessionStorage.setItem('localReceivers', JSON.stringify(updatedReceivers));
        toast({
            title: 'Receiver Deleted',
            description: `${receiverToDelete.name} has been removed from your list.`
        });
    };
    
    const handleSelectReceiver = (receiver: LocalReceiver) => {
        const params = new URLSearchParams({
            receiverName: receiver.name,
            receiverIban: receiver.iban,
            bankName: receiver.bankName,
        });
        router.push(`/dashboard/local-transfer?${params.toString()}`);
    }

    return (
        <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
            <Toaster />
            <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard/local-transfer">
                        <ChevronLeft className="h-8 w-8 text-white" />
                    </Link>
                </Button>
                <h1 className="text-xl font-bold">
                    All Local Receivers
                </h1>
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard">
                        <Home className="h-6 w-6 text-white" />
                    </Link>
                </Button>
            </header>

            <div className="flex-grow p-4 space-y-2 pb-24 overflow-y-auto">
                {receivers.map((receiver, index) => (
                    <div
                        key={`${receiver.iban}-${index}`}
                        onClick={() => handleSelectReceiver(receiver)}
                        className="relative border rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-gray-50"
                    >
                        <div className="flex items-center gap-3 overflow-hidden">
                            <div className="p-2 bg-gray-100 rounded-full">
                                <Landmark className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="flex-grow overflow-hidden">
                                <p className="font-bold text-sm truncate">{receiver.name}</p>
                                <p className="text-xs text-muted-foreground mt-1 truncate">{receiver.bankName}</p>
                                <p className="text-xs text-muted-foreground truncate">IBAN: {receiver.iban}</p>
                            </div>
                        </div>

                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:bg-red-100 hover:text-red-600 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="max-w-xs mx-auto">
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Receiver?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Are you sure you want to delete {receiver.name}? This action cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter className="grid grid-cols-2 gap-2">
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={(e) => handleDeleteReceiver(e, receiver)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                ))}
            </div>

            <BottomNavBar />
        </div>
    );
}
