import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mbaraya — Gestão e Geração de Documentos Excel',
  description:
    'Sistema Next.js + TailwindCSS + PostgreSQL com geradores Excel fiéis ao design, lógica e fórmulas oficiais da Mbaraya.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
