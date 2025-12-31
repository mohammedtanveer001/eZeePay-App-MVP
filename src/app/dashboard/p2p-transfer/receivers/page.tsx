
'use client';

import { useState, useEffect, MouseEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Home, Trash2, Plus } from 'lucide-react';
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
import { P2PReceiver } from '../page';
import { Toaster } from '@/components/ui/toaster';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const defaultP2PReceivers: P2PReceiver[] = [
    { name: 'Ahmed', mobileNumber: '+971501234567', avatarUrl: 'https://picsum.photos/seed/2/40/40' },
    { name: 'Fatima', mobileNumber: '+971559876543', avatarUrl: 'https://picsum.photos/seed/3/40/40' },
];

export default function P2PReceiversPage() {
    const [receivers, setReceivers] = useState<P2PReceiver[]>([]);
    const { toast } = useToast();
    const router = useRouter();

    useEffect(() => {
        const storedReceivers = sessionStorage.getItem('p2pReceivers');
        if (storedReceivers) {
            setReceivers(JSON.parse(storedReceivers));
        } else {
            setReceivers(defaultP2PReceivers);
        }
    }, []);

    const handleDeleteReceiver = (e: MouseEvent<HTMLButtonElement>, receiverToDelete: P2PReceiver) => {
        e.stopPropagation();
        const updatedReceivers = receivers.filter(r => r.mobileNumber !== receiverToDelete.mobileNumber);
        setReceivers(updatedReceivers);
        sessionStorage.setItem('p2pReceivers', JSON.stringify(updatedReceivers));
        toast({
            title: 'Receiver Deleted',
            description: `${receiverToDelete.name} has been removed from your list.`
        });
    };
    
    const handleSelectReceiver = (receiver: P2PReceiver) => {
        const params = new URLSearchParams({
            receiverName: receiver.name,
            mobileNumber: receiver.mobileNumber,
        });
        router.push(`/dashboard/p2p-transfer?${params.toString()}`);
    }

    return (
        <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
            <Toaster />
            <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard/p2p-transfer">
                        <ChevronLeft className="h-8 w-8 text-white" />
                    </Link>
                </Button>
                <h1 className="text-xl font-bold">
                    All P2P Receivers
                </h1>
                <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                    <Link href="/dashboard">
                        <Home className="h-6 w-6 text-white" />
                    </Link>
                </Button>
            </header>

            <div className="flex-grow p-4 space-y-2 pb-24 overflow-y-auto">
                <Link href="/dashboard/p2p-transfer/add-receiver" className="border border-dashed rounded-xl p-4 flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 text-primary font-semibold">
                    <Plus className="h-5 w-5" />
                    Add New Receiver
                </Link>

                {receivers.map((receiver, index) => (
                    <div
                        key={`${receiver.mobileNumber}-${index}`}
                        onClick={() => handleSelectReceiver(receiver)}
                        className="relative border rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-gray-50"
                    >
                        <div className="flex items-center gap-3 overflow-hidden">
                            <Avatar>
                                <AvatarImage src={receiver.avatarUrl} />
                                <AvatarFallback>{receiver.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-grow overflow-hidden">
                                <p className="font-bold text-sm truncate">{receiver.name}</p>
                                <p className="text-xs text-muted-foreground mt-1 truncate">{receiver.mobileNumber}</p>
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
