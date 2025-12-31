'use client';

import Link from 'next/link';
import { ChevronLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function TermsPage() {
    return (
        <main className="flex justify-center bg-gray-100">
            <div className="w-full max-w-sm min-h-screen bg-white shadow-2xl flex flex-col">
                <header className="flex items-center justify-between p-4 bg-[#0e1a64] text-white">
                    <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard/settings">
                            <ChevronLeft className="h-8 w-8 text-white" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold text-center flex-grow">
                        Terms &amp; Conditions
                    </h1>
                     <Button variant="ghost" size="icon" asChild className="h-10 w-10">
                        <Link href="/dashboard">
                            <Home className="h-6 w-6 text-white" />
                        </Link>
                    </Button>
                </header>
                
                <div className="flex-grow p-4 overflow-y-auto">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>App Usage Terms</AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground space-y-2">
                                <p>By using the eZeePay application, you agree to comply with all applicable laws and regulations. You are responsible for maintaining the confidentiality of your account and password.</p>
                                <p>This service is provided "as is" without any warranties. We are not liable for any damages arising from the use of this app.</p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>Business &amp; Transaction Terms</AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground space-y-2">
                                <p>All transactions are subject to the fees outlined in our "Fees &amp; Charges" schedule. We reserve the right to reverse transactions in case of errors or fraud.</p>
                                <p>Salary advance is a credit facility and is subject to eligibility criteria and automatic payroll deduction.</p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger>Privacy Policy</AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground space-y-2">
                                <p>We collect and use your personal data to provide and improve our services. We do not share your data with third parties for marketing purposes without your consent.</p>
                                <p>Your data is stored securely and protected with industry-standard encryption.</p>
                            </AccordionContent>
                        </AccordionItem>
                         <AccordionItem value="item-4">
                            <AccordionTrigger>ILOE Subscription Terms</AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground space-y-2">
                                <p>The Involuntary Loss of Employment (ILOE) insurance is provided by the relevant authorities and governed by UAE federal law. eZeePay acts as a facilitator for subscription and payment.</p>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>
        </main>
    );
}
