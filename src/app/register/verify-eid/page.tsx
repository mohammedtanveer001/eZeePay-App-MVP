'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ScanLine, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { AnimatePresence, motion } from 'framer-motion';

type VerificationStep = 'scanFront' | 'scanBack' | 'faceScan';

const EIDFrontFrame = () => (
    <div className="relative w-full aspect-[1.586] bg-gray-200 rounded-xl overflow-hidden border-2 border-dashed border-gray-400">
        <div className="absolute top-4 left-4">
            <p className="font-bold text-xs text-gray-500">United Arab Emirates</p>
            <p className="text-xs text-gray-500">Identity Card</p>
        </div>
        <div className="absolute top-1/3 left-4 w-12 h-16 bg-gray-300 rounded-md flex items-center justify-center">
            <UserCheck className="w-8 h-8 text-gray-400" />
        </div>
        <div className="absolute bottom-4 right-4 text-right">
            <div className="h-2 w-20 bg-gray-300 rounded-full mb-1"></div>
            <div className="h-1 w-16 bg-gray-300 rounded-full"></div>
        </div>
    </div>
);

const EIDBackFrame = () => (
    <div className="relative w-full aspect-[1.586] bg-gray-200 rounded-xl overflow-hidden border-2 border-dashed border-gray-400">
        <div className="absolute top-4 left-4 h-2 w-full max-w-[90%] bg-gray-300"></div>
        <div className="absolute top-10 left-4 right-4 h-16 bg-gray-300"></div>
        <div className="absolute bottom-4 left-4 text-xs text-gray-400">
             &lt;&lt;IDD784-1990-1234567-8&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
        </div>
    </div>
);

export default function VerifyEidPage() {
    const [step, setStep] = useState<VerificationStep>('scanFront');
    const [isScanning, setIsScanning] = useState(false);
    const router = useRouter();

    const progressValue = {
        scanFront: 20,
        scanBack: 30,
        faceScan: 40,
    };

    const handleScan = () => {
        setIsScanning(true);
        setTimeout(() => {
            if (step === 'scanFront') {
                setStep('scanBack');
            } else if (step === 'scanBack') {
                setStep('faceScan');
            } else if (step === 'faceScan') {
                // Simulate checking if EID exists. In a real app, this would be an API call.
                // For demo, we assume the EID is new and proceed to mobile registration.
                router.push('/register/mobile');
            }
            setIsScanning(false);
        }, 2000); // Simulate scanning time
    };

    const getTitle = () => {
        if (step === 'scanFront') return "Scan Emirates ID (Front)";
        if (step === 'scanBack') return "Scan Emirates ID (Back)";
        if (step === 'faceScan') return "Face Liveness Check";
        return "Identity Verification";
    }

    const getStepNumber = () => {
        if (step === 'scanFront') return 1;
        if (step === 'scanBack') return 1;
        if (step === 'faceScan') return 1;
        return 1;
    }

    const renderStepContent = () => {
        switch(step) {
            case 'scanFront':
                return (
                    <div className="w-full max-w-xs mx-auto text-center">
                        <p className="text-sm text-muted-foreground mb-4">Position the front of your original Emirates ID card within the frame.</p>
                        <EIDFrontFrame />
                    </div>
                );
            case 'scanBack':
                 return (
                    <div className="w-full max-w-xs mx-auto text-center">
                        <p className="text-sm text-muted-foreground mb-4">Flip the card and position the back within the frame.</p>
                        <EIDBackFrame />
                    </div>
                );
            case 'faceScan':
                return (
                     <div className="w-full max-w-xs mx-auto text-center">
                         <p className="text-sm text-muted-foreground mb-4">Position your face in the oval frame and hold still.</p>
                         <div className="relative w-48 h-64 mx-auto bg-gray-200 rounded-full overflow-hidden border-4 border-dashed border-gray-400">
                             <UserCheck className="w-24 h-24 text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                             {isScanning && <div className="absolute inset-0 border-8 border-dashed border-primary rounded-full animate-spin"></div>}
                         </div>
                    </div>
                );

        }
    }

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/register">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        {getTitle()}
                    </h1>
                    <div className="w-10"></div>
                </header>

                <div className="flex-grow p-6 flex flex-col">
                    <div className="mb-8">
                        <Progress value={progressValue[step]} className="w-full" />
                        <p className="text-center text-sm mt-2 text-muted-foreground">Step {getStepNumber()} of 5</p>
                    </div>

                    <div className="relative flex-grow flex flex-col items-center justify-center">
                        {/* Mock camera view */}
                        <div className="absolute inset-0 w-full h-full object-cover bg-gray-800 rounded-lg"></div>
                        <div className="absolute inset-0 bg-black/50"></div>
                        
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="relative z-10 w-full p-4"
                            >
                               {renderStepContent()}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
                 <div className="p-6 mt-auto border-t">
                    <Button size="lg" className="w-full" onClick={handleScan} disabled={isScanning}>
                        {isScanning ? 'Scanning...' : step === 'faceScan' ? 'Verify Face' : 'Scan Card'}
                        <ScanLine className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </div>
        </main>
    );
}
