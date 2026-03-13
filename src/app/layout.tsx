import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Listings Map',
  description:
    'Discover and submit local business listings on an interactive map',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full bg-gray-50 antialiased`}>
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">
              <Link
                href="/"
                className="font-semibold text-gray-900 text-lg tracking-tight"
              >
                Listings Map
              </Link>
              <div className="flex items-center gap-4">
                <Link
                  href="/"
                  className="text-sm text-gray-600 hover:text-gray-900 transition"
                >
                  Map
                </Link>
                <Link
                  href="/submit"
                  className="text-sm text-gray-600 hover:text-gray-900 transition"
                >
                  Submit
                </Link>
                <Link
                  href="/admin"
                  className="text-sm text-gray-600 hover:text-gray-900 transition"
                >
                  Admin
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="h-[calc(100vh-3.5rem)]">{children}</main>
      </body>
    </html>
  );
}
