import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { EzeePayLogo } from '@/components/ezeepay-logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LoginPage() {
  const uaeFlag = PlaceHolderImages.find(p => p.id === 'uae-flag');

  return (
    <main className="flex min-h-screen flex-col items-center bg-[#0e1a64] p-4 text-white font-body">
      <div className="flex flex-col items-center justify-center text-center flex-grow w-full max-w-sm">
        <div className="mb-8">
          <EzeePayLogo />
        </div>
        <h1 className="text-2xl font-semibold mb-4">Welcome to eZeePay</h1>
        <p className="text-sm text-gray-300 mb-8">Enter registered mobile number</p>
        
        <div className="w-full flex items-center gap-2 mb-4">
            <Button variant="outline" className="bg-white text-[#0e1a64] h-12 w-32 flex items-center justify-between">
              {uaeFlag && (
                <Image
                  src={uaeFlag.imageUrl}
                  alt="UAE Flag"
                  width={24}
                  height={18}
                  className="rounded-sm"
                  data-ai-hint={uaeFlag.imageHint}
                />
              )}
              <span>+971</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
            <Input
              type="tel"
              placeholder="50 100 1234"
              className="h-12 bg-white text-lg text-gray-500 text-center"
            />
        </div>

        <p className="text-sm">
          New User?{' '}
          <Link href="/register" className="font-semibold text-[#fcd739] underline">
            Register Now
          </Link>
        </p>
      </div>

      <div className="w-full max-w-sm pb-8">
        <Button className="w-full h-12 bg-[#fcd739] text-[#0e1a64] text-lg font-bold hover:bg-[#fcd739]/90">
          Continue
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </main>
  );
}
