import type { Metadata } from 'next';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';

export const metadata: Metadata = {
  title: 'Anggas — Full-Stack & Systems Engineer',
  description:
    'Portfolio of I Gusti Bagus Anggas Putra Maheswara — Full-Stack & Systems Engineer building high-concurrency Go platforms, privacy-first Hybrid RAG AI, and Rust WebAssembly tools.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg text-ink font-body antialiased selection:bg-gold/30 selection:text-[#FFF8EB] overflow-x-hidden">
        <div id="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
