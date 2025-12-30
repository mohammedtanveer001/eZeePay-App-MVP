import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const UaeFlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 4 3" className="rounded-sm">
        <rect width="1" height="3" fill="#F00" />
        <rect width="3" height="1" x="1" fill="#00732F" />
        <rect width="3" height="1" x="1" y="1" fill="#FFF" />
        <rect width="3" height="1" x="1" y="2" fill="#000" />
    </svg>
);


export default function LoginPage() {

  return (
    <main className="flex justify-center bg-gray-200">
      <div className="w-full max-w-sm min-h-screen bg-[#0e1a64] shadow-2xl flex flex-col">
        <header className="flex justify-start p-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <ChevronLeft className="h-6 w-6 text-white" />
            </Link>
          </Button>
        </header>

       <div className="flex flex-col flex-grow w-full max-w-sm mx-auto px-4 pt-8 text-center">
        <h1 className="text-2xl font-semibold text-white">Welcome to</h1>
        <div className="my-4 flex items-center justify-center font-bold" style={{ fontFamily: 'Inter, sans-serif' }}>
          <span className="text-6xl" style={{ color: '#fcd739' }}>e</span>
          <span className="text-9xl leading-none" style={{ color: '#1400ff' }}>Z</span>
          <div className="flex flex-col items-start justify-between h-[84px] -ml-2">
            <span className="text-4xl" style={{ color: '#fcd739' }}>ee</span>
            <span className="text-4xl" style={{ color: '#fcd739' }}>Pay</span>
          </div>
        </div>

        <div className="flex flex-col items-center justify-start pt-16 p-4 space-y-4">
          <p className="text-sm text-gray-300">Enter your registered mobile number</p>
          
          <div className="w-full flex items-center gap-2 max-w-xs">
              <Button variant="outline" className="bg-white text-[#0e1a64] h-12 flex items-center justify-between w-auto">
                <UaeFlagIcon />
                <span className="mx-2">+971</span>
                <ChevronRight className="h-4 w-4 rotate-90" />
              </Button>
              <Input
                type="tel"
                placeholder="50 100 1234"
                className="h-12 bg-white text-lg text-gray-500 text-center flex-1"
              />
          </div>

          <p className="text-sm text-white pt-2">
            New User?{' '}
            <Link href="/register" className="font-semibold text-[#00bf63] underline">
              Register Now
            </Link>
          </p>
        </div>
       </div>

      <div className="w-full max-w-sm p-6 mx-auto mt-auto">
        <Button size="lg" className="w-full bg-[#fcd739] text-[#0e1a64] text-lg font-bold hover:bg-[#fcd739]/90 h-12">
          Continue
          <ChevronRight className="ml-2 h-6 w-6 stroke-[3]" />
        </Button>
      </div>
      </div>
    </main>
  );
}
