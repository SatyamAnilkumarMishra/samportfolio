import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Satyam Mishra — Software Engineer',
  description: 'Software engineer focused on backend infrastructure, distributed systems, and AI/LLM applications.',
  keywords: ['Satyam Mishra', 'Software Engineer', 'Backend Engineering', 'Distributed Systems', 'AI Systems', 'Python', 'FastAPI', 'RAG'],
  authors: [{ name: 'Satyam Mishra' }],
  openGraph: {
    title: 'Satyam Mishra — Software Engineer',
    description: 'Software engineer focused on backend infrastructure, distributed systems, and AI/LLM applications.',
    url: 'https://satyam-mishra.dev',
    siteName: 'Satyam Mishra',
    locale: 'en_US',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#080A0C',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="bg-[#080A0C] text-[#F1F3F4] antialiased">
        {children}
      </body>
    </html>
  );
}
