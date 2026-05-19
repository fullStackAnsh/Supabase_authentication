// app/layout.js
import { Inter } from 'next/font/google';
import './globals.css'; 

// Optimize and load the font
const inter = Inter({ subsets: ['latin'] });

// Basic SEO Metadata
export const metadata = {
  title: 'My Next.js Application',
  description: 'Built with Next.js App Router',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}