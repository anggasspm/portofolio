import type { Metadata } from 'next';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';

export const metadata: Metadata = {
  title: 'Anggas Putra — Full-Stack & Systems Engineer',
  description:
    'I Gusti Bagus Anggas Putra Maheswara — Software Engineer building resilient Go systems, privacy-first Hybrid RAG, and local-first Rust WebAssembly software.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-stone-canvas text-ink font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
