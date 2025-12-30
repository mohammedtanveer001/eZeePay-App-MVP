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

       <div className="flex flex-col flex-grow w-full max-w-sm mx-auto px-4 pt-8">
        <div className="text-center">
            <h1 className="text-2xl font-semibold text-white">Welcome to</h1>
            <div className="flex items-center justify-center font-bold my-4 font-body h-20">
              <span className="text-5xl text-[#fcd739]">e</span>
              <span className="text-8xl font-black text-[#1400ff] -mx-1 tracking-tighter">Z</span>
              <div className="flex flex-col justify-between h-full py-1">
                <span className="text-2xl text-[#fcd739]">ee</span>
                <span className="text-2xl text-[#fcd739]">Pay</span>
              </div>
            </div>
        </div>

        <div className="flex flex-col items-center justify-start pt-16 p-4 space-y-4">
          <p className="text-sm text-gray-300">Enter your registered mobile number</p>
          
          <div className="w-full flex items-center gap-2 max-w-xs">
              <Button variant="outline" className="bg-white text-[#0e1a64] h-12 w-32 flex items-center justify-between">
                <UaeFlagIcon />
                <span>+971</span>
                <ChevronRight className="h-4 w-4 rotate-90" />
              </Button>
              <Input
                type="tel"
                placeholder="50 100 1234"
                className="h-12 bg-white text-lg text-gray-500 text-center"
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
        <Button size="lg" className="w-full bg-[#fcd739] text-[#0e1a64] text-lg font-bold hover:bg-[#fcd739]/90 h-14">
          Continue
          <ChevronRight className="ml-2 h-6 w-6 stroke-[3]" />
        </Button>
      </div>
      </div>
    </main>
  );
}
