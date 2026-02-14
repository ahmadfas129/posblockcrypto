'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import Image from 'next/image';

export default function Navbar() {
  const t = useTranslations();
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentLocale = pathname.split('/')[1] || 'en';

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'it', name: 'Italiano' },
    { code: 'pt', name: 'Português' },
    { code: 'ru', name: 'Русский' },
    { code: 'ar', name: 'العربية' },
    { code: 'zh', name: '中文' },
    { code: 'ja', name: '日本語' },
    { code: 'ko', name: '한국어' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'tr', name: 'Türkçe' },
    { code: 'nl', name: 'Nederlands' },
    { code: 'sv', name: 'Svenska' },
    { code: 'pl', name: 'Polski' },
    { code: 'id', name: 'Bahasa Indonesia' },
    { code: 'th', name: 'ไทย' },
    { code: 'vi', name: 'Tiếng Việt' },
    { code: 'ur', name: 'اردو' },
  ];

  const navLinks = [
    { href: `/${currentLocale}`, label: t('nav.home') },
    { href: `/${currentLocale}/technology`, label: t('nav.technology') },
    { href: `/${currentLocale}/about`, label: t('nav.about') },
    { href: `/${currentLocale}/pricing`, label: t('nav.pricing') },
  ];

  const changeLanguage = (locale: string) => {
    const pathWithoutLocale = pathname.replace(`/${currentLocale}`, '');
    window.location.href = `/${locale}${pathWithoutLocale}`;
  };

  return (
    <nav className="fixed top-0 w-full bg-primary/90 backdrop-blur-md border-b border-gold/20 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href={`/${currentLocale}`} className="flex items-center space-x-2">
            <Image src="/logo.svg" alt="PosBlockCrypto" width={40} height={40} className="rounded-lg" />
            <span className="text-gold font-bold text-xl hidden sm:block">PosBlockCrypto</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  pathname === link.href ? 'text-gold' : 'text-gray-300'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="px-3 py-2 text-sm text-gray-300 hover:text-gold transition-colors border border-gold/20 rounded-lg"
              >
                {languages.find((l) => l.code === currentLocale)?.name || 'English'}
              </button>
              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-primary-light border border-gold/20 rounded-lg shadow-xl max-h-96 overflow-y-auto">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gold/10 hover:text-gold transition-colors"
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth Buttons */}
            {session ? (
              <div className="hidden md:flex items-center space-x-4">
                <Link
                  href={`/${currentLocale}/dashboard`}
                  className="text-sm font-medium text-gray-300 hover:text-gold transition-colors"
                >
                  {t('nav.dashboard')}
                </Link>
                {session.user.role === 'ADMIN' && (
                  <Link
                    href={`/${currentLocale}/admin`}
                    className="text-sm font-medium text-gray-300 hover:text-gold transition-colors"
                  >
                    {t('nav.admin')}
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="px-4 py-2 text-sm font-medium text-primary bg-gradient-gold rounded-lg hover:opacity-90 transition-opacity"
                >
                  {t('dashboard.logout')}
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-4">
                <Link
                  href={`/${currentLocale}/login`}
                  className="text-sm font-medium text-gray-300 hover:text-gold transition-colors"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  href={`/${currentLocale}/signup`}
                  className="px-4 py-2 text-sm font-medium text-primary bg-gradient-gold rounded-lg hover:opacity-90 transition-opacity"
                >
                  {t('nav.signup')}
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-300 hover:text-gold"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm font-medium text-gray-300 hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {session ? (
              <>
                <Link href={`/${currentLocale}/dashboard`} className="block text-sm font-medium text-gray-300 hover:text-gold transition-colors">
                  {t('nav.dashboard')}
                </Link>
                {session.user.role === 'ADMIN' && (
                  <Link href={`/${currentLocale}/admin`} className="block text-sm font-medium text-gray-300 hover:text-gold transition-colors">
                    {t('nav.admin')}
                  </Link>
                )}
                <button onClick={() => signOut()} className="block w-full text-left text-sm font-medium text-gray-300 hover:text-gold transition-colors">
                  {t('dashboard.logout')}
                </button>
              </>
            ) : (
              <>
                <Link href={`/${currentLocale}/login`} className="block text-sm font-medium text-gray-300 hover:text-gold transition-colors">
                  {t('nav.login')}
                </Link>
                <Link href={`/${currentLocale}/signup`} className="block text-sm font-medium text-gray-300 hover:text-gold transition-colors">
                  {t('nav.signup')}
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
