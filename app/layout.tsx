import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from './providers/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Chaloemsak Arsung | Full-Stack Developer',
  description: 'Computer Engineering student passionate about building full-stack applications, mobile apps, IoT systems, and integrating AI tools into real-world projects.',
  keywords: 'Full-Stack Developer, Web Developer, Mobile Developer, IoT, React, Next.js, Flutter, Node.js',
  authors: [{ name: 'Chaloemsak Arsung' }],
  openGraph: {
    title: 'Chaloemsak Arsung | Full-Stack Developer',
    description: 'Computer Engineering student passionate about building innovative solutions',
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
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

