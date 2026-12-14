import type { Metadata } from 'next';
import '@fontsource-variable/outfit';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';

export const metadata: Metadata = {
  title: 'Anggas Putra — Full-Stack & Systems Engineer',
  description:
    'Portfolio of I Gusti Bagus Anggas Putra Maheswara — Liquid Glass interactive showcase featuring PulseGuard, DocAudit, ZeroUpload, and GitBrief.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="vivid">
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
