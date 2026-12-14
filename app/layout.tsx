import type { Metadata } from 'next';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';

export const metadata: Metadata = {
  title: 'Anggas Putra — Engineering Dossier (AP-2026)',
  description:
    'Engineering Dossier of I Gusti Bagus Anggas Putra Maheswara — Full-Stack & Systems Engineer building Go anti-SSRF telemetry, UU PDP Hybrid RAG auditing, and Rust WebAssembly tools.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
