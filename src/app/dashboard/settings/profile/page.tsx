'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Home, Smartphone, Fingerprint, ChevronRight, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const profileMenuItems = [
    {
        label: "Update Mobile Number",
        href: "/dashboard/settings/profile/verify?flow=mobile",
        icon: Smartphone
    },
    {
        label: "Update Emirates ID",
        href: "/dashboard/settings/profile/update-eid",
        icon: Fingerprint
    },
    {
        label: "Update Profile Picture",
        href: "/dashboard/settings/profile/verify?flow=photo",
        icon: UserCircle
    }
];

export default function ProfileSettingsPage() {
    const router = useRouter();

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/settings">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Profile Information
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4">
                    <Card>
                        <CardContent className="p-0">
                           <ul className="divide-y">
                                {profileMenuItems.map((item) => (
                                    <li key={item.label}>
                                        <Link href={item.href} className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer">
                                            <div className="flex items-center gap-4">
                                                <item.icon className="h-6 w-6 text-primary" />
                                                <span className="font-semibold text-gray-800">{item.label}</span>
                                            </div>
                                            <ChevronRight className="h-5 w-5 text-gray-400" />
                                        </Link>
                                    </li>
                                ))}
                           </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
