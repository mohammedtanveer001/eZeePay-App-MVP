'use client';

import Link from 'next/link';
import { ChevronLeft, Rocket, Smartphone, Briefcase, FileText, Users, Globe, Home, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BottomNavBar } from '@/components/bottom-nav-bar';

const allFeatures = [
    { label: 'International transfer', href: '/dashboard/international-transfer', icon: Rocket},
    { label: 'Local Transfer (UAE)', href: '/dashboard/local-transfer', icon: Users},
    { label: 'International Mobile Top-Up', href: '/dashboard/mobile-topup-international', icon: Globe},
    { label: 'Local Mobile Top-Up (UAE)', href: '/dashboard/mobile-topup', icon: Smartphone},
    { label: 'Salary Advance', href: '/dashboard/salary-advance', icon: Briefcase},
    { label: 'ILOE', href: '/dashboard/iloe', icon: FileText},
    { label: 'eZ to eZ Transfer', href: '/dashboard/p2p-transfer', icon: Users},
    { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function AllFeaturesPage() {
    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        All Features
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                         <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-6 overflow-y-auto pb-24">
                     <div className="grid grid-cols-3 gap-4 py-4">
                        {allFeatures.map(feature => {
                            const Icon = feature.icon;
                            return (
                                <Link href={feature.href} key={feature.label} className="flex flex-col items-center text-center gap-2 p-2 rounded-lg hover:bg-gray-100">
                                    <Button variant="outline" size="icon" className="h-16 w-16 rounded-full bg-blue-50 border-blue-200">
                                        <Icon className="h-8 w-8 text-blue-800" />
                                    </Button>
                                    <p className="text-xs font-medium text-gray-700">{feature.label}</p>
                                </Link>
                            )
                        })}
                    </div>
                </div>

                <BottomNavBar />
            </div>
        </main>
    );
}
