import type { Metadata } from 'next';
import { ToastProvider } from '@multi-zones-nextjs/ui';
import './globals.css';
import LayoutClient from './layout-client';

export const metadata: Metadata = {
  title: 'Maintenance Schedule - Multi-Zone Next.js',
  description: 'Maintenance Schedule zone',
  manifest: '/manifest.json',
};

export default function MaintenanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ToastProvider>
          <LayoutClient>{children}</LayoutClient>
        </ToastProvider>
      </body>
    </html>
  );
}