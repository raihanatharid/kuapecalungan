'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function TopNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Beranda' },
    { href: '/fiqih', label: 'Fiqih' },
    { href: '/kontak', label: 'Kontak' },
    { href: '/lokasi', label: 'Lokasi' },
  ];

  return (
    <nav className="hidden md:block bg-islamic-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold">
            KUA Pecalungan
          </Link>
          <div className="flex space-x-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`hover:text-islamic-200 transition-colors ${
                    isActive ? 'border-b-2 border-white font-semibold' : ''
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
