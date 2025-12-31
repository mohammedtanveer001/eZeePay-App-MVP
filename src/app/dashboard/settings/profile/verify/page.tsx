'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Home, Scan, ScanLine, UserCheck, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { AnimatePresence, motion } from 'framer-motion';

type VerificationStep = 'cameraAccess' | 'scanFront' | 'scanBack' | 'faceScan';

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

function VerificationContent() {
    const [step, setStep] = useState<VerificationStep>('cameraAccess');
    const [progress, setProgress] = useState(0);
    const [hasCameraPermission, setHasCameraPermission] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const { toast } = useToast();
    const router = useRouter();
    const searchParams = useSearchParams();
    const flow = searchParams.get('flow'); // 'mobile', 'eid', or 'photo'

    const stepDetails = {
        cameraAccess: { progress: 0, title: 'Camera Access' },
        scanFront: { progress: 25, title: "Scan Emirates ID (Front)" },
        scanBack: { progress: 50, title: "Scan Emirates ID (Back)" },
        faceScan: { progress: 75, title: "Face Liveness Check" },
    };

    useEffect(() => {
        const getCameraPermission = async () => {
            if (hasCameraPermission) return;
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                setHasCameraPermission(true);
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                setStep('scanFront');
                setProgress(stepDetails.scanFront.progress);
            } catch (error) {
                console.error('Error accessing camera:', error);
                setHasCameraPermission(false);
                toast({
                    variant: 'destructive',
                    title: 'Camera Access Denied',
                    description: 'Please enable camera permissions in your browser settings.',
                });
            }
        };

        if (step === 'cameraAccess') {
            getCameraPermission();
        }

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [step]);
    
    const handleContinue = () => {
        if (flow === 'photo') {
            setProgress(100);
            toast({ title: "Verification Successful", description: "Your identity has been verified." });
            router.push('/dashboard/settings/profile/update-photo-success');
            return;
        }

        if (step === 'scanFront') {
            setStep('scanBack');
            setProgress(stepDetails.scanBack.progress);
        } else if (step === 'scanBack') {
            setStep('faceScan');
            setProgress(stepDetails.faceScan.progress);
        } else if (step === 'faceScan') {
            setProgress(100);
            toast({ title: "Verification Successful", description: "Your identity has been verified." });
            if (flow === 'eid') {
                 router.push('/dashboard/settings/profile/success-eid');
            } else {
                 router.push('/dashboard/settings/profile/success-mobile');
            }
        }
    };

    const getTitle = () => {
        if (flow === 'photo') return "Update Profile Photo";
        if (step === 'cameraAccess') return 'Camera Access';
        if (step === 'scanFront') return "Scan Emirates ID (Front)";
        if (step === 'scanBack') return "Scan Emirates ID (Back)";
        if (step === 'faceScan') return "Face Liveness Check";
        return "Identity Verification";
    }

    const renderStepContent = () => {
        if (flow === 'photo') {
             return (
                 <div className="w-full max-w-xs mx-auto text-center">
                    <h2 className="text-lg font-semibold text-center mb-4">{getTitle()}</h2>
                     <div className="relative w-48 h-48 mx-auto bg-gray-200 rounded-full overflow-hidden border-4 border-primary">
                         <UserCheck className="w-24 h-24 text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                         <div className="absolute inset-0 border-8 border-dashed border-white/50 rounded-full animate-spin-slow"></div>
                     </div>
                     <p className="text-sm text-muted-foreground mt-4">Position your face in the frame to capture a new photo.</p>
                </div>
            );
        }

        switch(step) {
            case 'cameraAccess':
                return (
                    <div className="text-center">
                        <ScanLine className="h-16 w-16 mx-auto text-primary animate-pulse" />
                        <h2 className="text-xl font-bold mt-4">Requesting Camera Access</h2>
                        <p className="text-muted-foreground mt-2">We need to access your camera to verify your identity.</p>
                    </div>
                );
            case 'scanFront':
                return (
                    <div className="w-full max-w-xs mx-auto">
                        <h2 className="text-lg font-semibold text-center mb-4">{getTitle()}</h2>
                        <EIDFrontFrame />
                    </div>
                );
            case 'scanBack':
                 return (
                    <div className="w-full max-w-xs mx-auto">
                        <h2 className="text-lg font-semibold text-center mb-4">{getTitle()}</h2>
                        <EIDBackFrame />
                    </div>
                );
            case 'faceScan':
                return (
                     <div className="w-full max-w-xs mx-auto text-center">
                        <h2 className="text-lg font-semibold text-center mb-4">{getTitle()}</h2>
                         <div className="relative w-48 h-64 mx-auto bg-gray-200 rounded-full overflow-hidden border-4 border-primary">
                             <UserCheck className="w-24 h-24 text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                             <div className="absolute inset-0 border-8 border-dashed border-white/50 rounded-full animate-spin-slow"></div>
                         </div>
                         <p className="text-sm text-muted-foreground mt-4">Position your face in the frame and hold still.</p>
                    </div>
                );

        }
    }

    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <Toaster />
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/settings/profile">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">
                        {flow === 'photo' ? "Update Photo" : "Identity Verification"}
                    </h1>
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>

                <div className="flex-grow p-4 flex flex-col">
                    {step !== 'cameraAccess' && <Progress value={progress} className="w-full mb-8" />}
                    
                    <div className="relative flex-grow flex flex-col items-center justify-center">
                        {/* Camera feed */}
                        <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover" autoPlay playsInline muted />
                        <div className="absolute inset-0 bg-black/50"></div>
                        
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="relative z-10 w-full p-4"
                            >
                               {renderStepContent()}
                            </motion.div>
                        </AnimatePresence>

                        {!hasCameraPermission && step === 'cameraAccess' && (
                            <Card className="m-4 relative z-10 border-destructive">
                                <CardContent className="p-4 text-center">
                                    <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-2" />
                                    <p className="font-bold text-destructive">Camera Required</p>
                                    <p className="text-sm text-muted-foreground">Please grant camera access in your browser to continue.</p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                    
                    {(step !== 'cameraAccess' || flow === 'photo') && (
                        <div className="p-4 mt-auto border-t bg-white">
                            <Button size="lg" className="w-full" onClick={handleContinue} disabled={!hasCameraPermission}>
                                {flow === 'photo' ? 'Capture & Update' : 'Continue'}
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}

export default function VerificationPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <VerificationContent />
        </Suspense>
    );
}
