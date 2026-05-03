import React from 'react';
import { Header } from './Header';
import { ToastProvider } from './Toast';
import { Footer } from './Footer';
interface LayoutProps {
  title: string;
  logo?: string;
  navigation?: Array<{ href: string; label: string }>;
  user?: { name: string } | null;
  onLogout?: () => void;
  children: React.ReactNode;
}

export function Layout({ title, logo, navigation, user, onLogout, children }: LayoutProps) {
  return (
    <ToastProvider>
      <div className="min-h-screen">
        <Header title={title} logo={logo} navigation={navigation} user={user} onLogout={onLogout} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </main>
        <Footer companyName="Microcenter, Bahrain" />
      </div>
    </ToastProvider>
  );
}