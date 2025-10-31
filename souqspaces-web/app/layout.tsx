import './globals.css';
import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { LanguageInitializer } from '@/components/providers/language-initializer';
import { Providers } from './providers';
import { marketplaceConfig } from '@/config/marketplace';

export const metadata: Metadata = {
  title: `${marketplaceConfig.name} - ${marketplaceConfig.country} Marketplace`,
  description: `${marketplaceConfig.description} in ${marketplaceConfig.country}`,
  keywords: marketplaceConfig.keywords.join(', '),
  authors: [{ name: 'SouqSpaces Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white flex flex-col">
        <Providers>
          <LanguageInitializer />
          <Header />
          <main className="flex-1 w-full">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
