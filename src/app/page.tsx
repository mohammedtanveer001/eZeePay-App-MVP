import { LanguageSelector } from '@/components/language-selector';

export default function Home() {
  return (
    <main className="flex justify-center bg-gray-200">
      <div className="w-full max-w-sm min-h-screen bg-background shadow-2xl flex flex-col">
        <LanguageSelector />
      </div>
    </main>
  );
}
