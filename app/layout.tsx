import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Scientific Paper Webflow | Iron Biofortification Research',
  description: 'Interactive visual presentation of "The dual benefit of a dominant mutation in Arabidopsis IRON DEFICIENCY TOLERANT1 for iron biofortification and heavy metal phytoremediation"',
  keywords: ['iron biofortification', 'scientific paper', 'plant biotechnology', 'IDT1', 'phytoremediation'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
