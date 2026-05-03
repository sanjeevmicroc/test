import React from 'react';
import Link from 'next/link';

interface HeaderProps {
  title: string;
  navigation?: Array<{ href: string; label: string }>;
  logo?: string;
  user?: { name: string } | null;
  onLogout?: () => void;
}

export function Header({ title, logo, navigation = [], user, onLogout }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          <div className="flex items-center">
            {logo && <img src={logo} alt="Logo" className="h-16 w-auto mr-3" />}
            <h1 className="text-xl font-bold text-gray-900">{title}</h1>
          </div>

          <div className="flex items-center space-x-4">
            <nav className="flex space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-600  hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            {user && (
              <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
                <span className="text-sm text-gray-600">Welcome, {user.name}</span>
                {onLogout && (
                  <button
                    onClick={onLogout}
                    className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded text-sm font-medium transition-colors"
                  >
                    Logout
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}