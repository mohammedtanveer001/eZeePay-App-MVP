'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, List, Rocket, Bell, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from './ui/button';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/dashboard/transactions', icon: List, label: 'Transactions' },
  { href: '/dashboard/international-transfer', icon: Rocket, label: 'Send', isCenter: true },
  { href: '/dashboard/notifications', icon: Bell, label: 'Alerts' },
  { href: '#', icon: LayoutGrid, label: 'All', isSheet: true },
];

const allFeatures = [
    { label: 'International transfer', href: '/dashboard/international-transfer'},
    { label: 'Local Transfer (UAE)', href: '#'},
    { label: 'International Mobile Top-Up', href: '#'},
    { label: 'Local Mobile Top-Up (UAE)', href: '#'},
    { label: 'Salary Advance', href: '#'},
    { label: 'ILOE', href: '#'},
    { label: 'eZ to eZ Transfer', href: '#'},
]

export function BottomNavBar() {
  const pathname = usePathname();

  const renderNavItem = (item: typeof navItems[number], index: number) => {
    const isActive = pathname === item.href;
    const Icon = item.icon;

    if (item.isSheet) {
      return (
        <Sheet key={item.label}>
            <SheetTrigger asChild>
                <button
                    className="flex flex-col items-center justify-center gap-1 text-xs text-gray-500 w-16"
                >
                    <Icon className="h-6 w-6" />
                    <span>{item.label}</span>
                </button>
            </SheetTrigger>
            <SheetContent side="bottom" className="w-full max-w-sm mx-auto rounded-t-2xl">
                <SheetHeader className="text-left">
                    <SheetTitle>All Features</SheetTitle>
                </SheetHeader>
                <div className="grid grid-cols-3 gap-4 py-4">
                    {allFeatures.map(feature => (
                        <Link href={feature.href} key={feature.label} className="flex flex-col items-center text-center gap-2 p-2 rounded-lg hover:bg-gray-100">
                             <Button variant="outline" size="icon" className="h-14 w-14 rounded-full bg-blue-50 border-blue-200">
                                <Rocket className="h-7 w-7 text-blue-800" />
                            </Button>
                            <p className="text-xs font-medium">{feature.label}</p>
                        </Link>
                    ))}
                </div>
            </SheetContent>
        </Sheet>
      );
    }
    
    if (item.isCenter) {
      return (
        <Link
          href={item.href}
          key={item.href}
          className="relative -mt-8"
        >
          <div className={cn(
            "flex items-center justify-center h-16 w-16 rounded-full bg-[#00bf63] text-white shadow-lg",
          )}>
            <Icon className="h-8 w-8" />
          </div>
        </Link>
      );
    }
    
    return (
      <Link
        href={item.href}
        key={item.href}
        className={cn(
          'flex flex-col items-center justify-center gap-1 text-xs w-16',
          isActive ? 'text-[#00bf63]' : 'text-gray-500'
        )}
      >
        <Icon className="h-6 w-6" />
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-sm mx-auto h-20 bg-white border-t border-gray-200 flex items-center justify-around px-2 shadow-[0_-1px_10px_rgba(0,0,0,0.05)] z-50">
      {navItems.map(renderNavItem)}
    </nav>
  );
}
