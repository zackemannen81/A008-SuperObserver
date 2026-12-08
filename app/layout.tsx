import type { Metadata } from 'next';
import {
  Wix_Madefor_Display,
  Instrument_Sans,
  Source_Code_Pro,
} from 'next/font/google';
import './globals.css';

const wixDisplay = Wix_Madefor_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-wix-display',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-source-code-pro',
});

export const metadata: Metadata = {
  title: 'Runtime Super Observer — Midnight Neon',
  description:
    'Read-only runtime observability workbench for multi-agent context, retrieval, provider calls, compaction, memory ingestion, and communication telemetry.',
  openGraph: {
    title: 'Runtime Super Observer — Midnight Neon',
    description:
      'Read-only runtime observability workbench for multi-agent context, retrieval, provider calls, compaction, memory ingestion, and communication telemetry.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Runtime Super Observer — Midnight Neon',
    description:
      'Read-only runtime observability workbench for multi-agent context, retrieval, provider calls, compaction, memory ingestion, and communication telemetry.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="sv"
      className={`dark ${wixDisplay.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-dark-primary selection:text-dark-on-primary"
      >
        {children}
      </body>
    </html>
  );
}
