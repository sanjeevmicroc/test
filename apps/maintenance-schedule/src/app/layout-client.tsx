"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToast, Layout } from '@multi-zones-nextjs/ui';

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ name: string } | null>(null);
  const router = useRouter();
  const { showToast } = useToast();

  useEffect(() => {
    console.log('routerrouterrouterrouterrouterrouterrouterrouter');
    fetch('/api/auth', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (data.authenticated) {
          setUser(data.user);
        }
      })
      .catch(() => { });
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST', credentials: 'include' });
      setUser(null);
      showToast("Logged out successfully", "success");
      router.push('/');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <Layout
      title="Al Rawdha Maintenance Services"
      //logo="/crest.png"
      user={user}
      onLogout={user ? handleLogout : undefined}
    >
      {children}
    </Layout>
  );
}