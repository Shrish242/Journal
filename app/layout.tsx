import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: 'Journals',
  description: 'A personal journal about technology, life, sports, AI, and critical thinking.',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 selection:bg-blue-100 selection:text-blue-900 text-gray-800">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 py-8">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
