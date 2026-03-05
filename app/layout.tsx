import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Debasish Nandi - Full-Stack Software Engineer',
  description:
    'Portfolio of Debasish Nandi, a Full-Stack Software Engineer specializing in distributed systems, Go, microservices, and scalable architecture. Experience at NCR Voyix and Cylogic building high-performance backend systems.',
  keywords: [
    'Software Engineer',
    'Full-Stack Developer',
    'Go',
    'Golang',
    'TypeScript',
    'Distributed Systems',
    'Microservices',
    'Kubernetes',
    'GCP',
    'Backend Engineer',
  ],
  authors: [{ name: 'Debasish Nandi' }],
  openGraph: {
    title: 'Debasish Nandi - Full-Stack Software Engineer',
    description:
      'Full-Stack Engineer specializing in distributed systems and scalable architecture',
    type: 'website',
    url: 'https://github.com/KiritoCyanPine',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
