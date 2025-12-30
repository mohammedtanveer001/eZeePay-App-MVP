'use client';

import { AlertCircle, ChevronLeft, Home } from 'lucide-react';
import Link from 'next/link';
import { BottomNavBar } from '@/components/bottom-nav-bar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function NotificationsPage() {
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
            Notifications
          </h1>
          <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                <Link href="/dashboard">
                    <Home className="h-6 w-6 text-white" />
                </Link>
            </Button>
        </header>

        <div className="flex-grow p-6 space-y-4 overflow-y-auto pb-24">
          <Card className="border-red-500 border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <AlertCircle />
                Scam & Fraud Alert
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700">
                We have detected unusual activity on your account. Please be
                cautious of any suspicious emails, texts, or phone calls
                claiming to be from eZeePay. We will never ask for your
                password or personal information.
              </p>
              <Button variant="destructive" className="mt-4 w-full">
                Secure Your Account
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Promotional Offer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700">
                Send money to your loved ones with zero fees for the first
                three transfers! Offer ends soon.
              </p>
            </CardContent>
          </Card>
        </div>

        <BottomNavBar />
      </div>
    </main>
  );
}
