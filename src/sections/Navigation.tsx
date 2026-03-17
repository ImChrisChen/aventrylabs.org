'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import Logo from '../components/Logo';
import LanguageSwitcher from '../components/LanguageSwitcher';

const Navigation = () => {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('home'), href: '#hero' },
    { name: t('products'), href: '#products' },
    { name: t('services'), href: '#services' },
    { name: t('about'), href: '#about' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/70 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      }`}
      style={{
        height: isScrolled ? '64px' : '80px',
        transitionTimingFunction: 'var(--ease-expo-out)',
      }}
    >
      <div className="w-full h-full px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#hero');
          }}
          className="transition-all duration-500"
          style={{ 
            transitionTimingFunction: 'var(--ease-expo-out)',
            transform: isScrolled ? 'scale(0.85)' : 'scale(1)',
          }}
        >
          <Logo 
            className="h-8 w-auto" 
            color="#FFFFFF" 
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="relative text-sm font-medium transition-colors duration-300 link-underline text-white/90 hover:text-white"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button & Language Switcher */}
        <div className="hidden md:flex items-center gap-6">
          <LanguageSwitcher />
          <a
            href="mailto:info@aventrylabs.org"
            className="px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-sm"
            style={{
              transitionTimingFunction: 'var(--ease-spring)',
            }}
          >
            {t('contact')}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl shadow-lg transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="text-white text-lg font-medium py-2"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#contact');
            }}
            className="bg-white text-black px-6 py-3 rounded-full text-center font-medium mt-2"
          >
            {t('contact')}
          </a>
          <div className="pt-2 border-t border-white/10">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
