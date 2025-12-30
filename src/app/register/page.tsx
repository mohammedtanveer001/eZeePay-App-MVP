import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FinVerseLogo } from '@/components/finverse-logo';

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to language selection
          </Link>
        </Button>
        <Card className="shadow-2xl">
          <CardHeader className="items-center text-center space-y-2 pt-8">
            <FinVerseLogo />
            <CardTitle className="text-2xl pt-4">Create your account</CardTitle>
            <CardDescription>
              This is the placeholder registration page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center items-center h-48">
              <p className="text-muted-foreground">Registration form will be here.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
