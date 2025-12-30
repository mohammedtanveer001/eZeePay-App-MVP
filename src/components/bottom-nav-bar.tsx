'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, List, Rocket, Bell, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/dashboard/transactions', icon: List, label: 'Transactions' },
  { href: '/dashboard/international-transfer', icon: Rocket, label: 'Send', isCenter: true },
  { href: '/dashboard/notifications', icon: Bell, label: 'Alerts' },
  { href: '/dashboard/all-features', icon: LayoutGrid, label: 'All' },
];

export function BottomNavBar() {
  const pathname = usePathname();

  const renderNavItem = (item: typeof navItems[number]) => {
    const isActive = pathname === item.href;
    const Icon = item.icon;
    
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
