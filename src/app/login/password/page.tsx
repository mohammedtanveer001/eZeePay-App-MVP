'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const CustomLockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" fill="#1400ff" stroke="#1400ff" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#1400ff" fill="none" />
  </svg>
);


export default function PasswordPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="flex justify-center bg-gray-200">
      <div className="w-full max-w-sm min-h-screen bg-[#0e1a64] shadow-2xl flex flex-col">
        <header className="flex justify-start p-4">
          <Button variant="ghost" size="icon" asChild className="h-12 w-12">
            <Link href="/login">
              <ChevronLeft className="h-10 w-10 text-white" />
            </Link>
          </Button>
        </header>

        <div className="flex flex-col flex-grow w-full max-w-sm mx-auto px-4 pt-8 text-center">
          <h1 className="text-6xl font-bold text-[#fcd739]" style={{ fontFamily: 'Inter, sans-serif' }}>
            e<span style={{ color: '#1400ff' }}>Z</span>eePay
          </h1>
          <p className="text-xl text-white mt-2">Welcome back</p>
          <p className="text-2xl text-white font-semibold">Mariam!</p>
          
          <div className="flex flex-col items-center justify-start pt-16 p-4 space-y-4">
            <p className="text-sm text-gray-300">Enter your password</p>
            
            <div className="relative w-full max-w-xs flex items-center">
              <div className="absolute left-3">
                <CustomLockIcon />
              </div>
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="XXXXXX"
                className="h-12 bg-white text-lg text-gray-500 text-center flex-1 pl-12 pr-12"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 h-10 w-10 text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-8 w-8" /> : <Eye className="h-8 w-8" />}
              </Button>
            </div>

            <Button variant="outline" className="text-sm font-semibold text-white bg-transparent border-white/50 hover:bg-white/10 hover:text-white h-auto px-4 py-1">
              Forgot Password?
            </Button>
          </div>
        </div>

        <div className="w-full max-w-sm p-6 mx-auto mt-auto">
          <Button size="lg" className="w-full bg-[#fcd739] text-[#0e1a64] text-lg font-bold hover:bg-[#fcd739]/90 h-12">
            Login
            <ChevronRight className="ml-2 h-6 w-6 stroke-[3]" />
          </Button>
        </div>
      </div>
    </main>
  );
}
