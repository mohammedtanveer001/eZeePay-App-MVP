'use client';

import Link from 'next/link';
import { ChevronLeft, Home, User, FileText, FileBadge, Shield, Power, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const settingsItems = [
    { href: '/dashboard/settings/profile', icon: User, label: 'Profile Information', description: 'Update your mobile number and Emirates ID.' },
    { href: '/dashboard/settings/subscription', icon: Star, label: 'My Subscription', description: 'View and manage your subscription plan.' },
    { href: '/dashboard/settings/statement', icon: FileText, label: 'Download Account Statement', description: 'Get a PDF statement for a selected date range.' },
    { href: '/dashboard/settings/fees', icon: FileBadge, label: 'Fees & Charges', description: 'View the schedule of charges.' },
    { href: '/dashboard/settings/terms', icon: Shield, label: 'Terms & Conditions', description: 'Read our terms, policies, and conditions.' },
];

export default function SettingsPage() {
    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/all-features">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        Settings
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 overflow-y-auto">
                    <Card>
                        <CardContent className="p-0">
                            <ul className="space-y-1">
                                {settingsItems.map((item, index) => (
                                    <li key={item.label}>
                                        <Link href={item.href} className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer">
                                            <item.icon className="h-6 w-6 text-primary" />
                                            <div className="flex-grow">
                                                <p className="font-semibold text-gray-800">{item.label}</p>
                                                <p className="text-xs text-muted-foreground">{item.description}</p>
                                            </div>
                                        </Link>
                                        {index < settingsItems.length - 1 && <Separator />}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                    <div className="pt-4">
                        <Button variant="destructive" className="w-full justify-start p-4 h-auto text-base">
                            <Power className="mr-4 h-6 w-6" />
                            Log Out
                        </Button>
                    </div>
                </div>
            </div>
        </main>
    );
}
