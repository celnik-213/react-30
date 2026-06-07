import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Moja Firma',
  description: 'Next.js - Zadanie 2',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <body>
        <nav style={{
          padding: '20px',
          backgroundColor: '#1f2937',
          color: 'white',
          marginBottom: '30px'
        }}>
          <a href="/" style={{ color: 'white', marginRight: '25px', textDecoration: 'none' }}>
            Strona Główna
          </a>
          <a href="/about" style={{ color: 'white', marginRight: '25px', textDecoration: 'none' }}>
            O nas
          </a>
          <a href="/services" style={{ color: 'white', textDecoration: 'none' }}>
            Usługi
          </a>
        </nav>

        <main style={{ padding: '0 20px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}