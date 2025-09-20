import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TextifyPro - AI-Powered Image to Text Generator',
  description: 'Transform images into text instantly with AI. Upload any image and get accurate text extraction powered by advanced AI technology.',
  keywords: 'image to text, OCR, AI text extraction, image recognition, text generator',
  openGraph: {
    title: 'TextifyPro - Turn Images into Words with AI',
    description: 'Transform images into text instantly with AI-powered extraction',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}