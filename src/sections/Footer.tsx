'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslations } from 'next-intl';
import { Mail } from 'lucide-react';
import Logo from '../components/Logo';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const footerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in animation
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.animate-item') || [],
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const quickLinks = [
    { name: tNav('home'), href: '#hero' },
    { name: tNav('services'), href: '#services' },
    { name: tNav('about'), href: '#about' },
    { name: tNav('contact'), href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full py-16 lg:py-20 bg-[#0A0A0A] border-t border-white/5"
    >
      <div
        ref={contentRef}
        className="w-full px-6 lg:px-12 xl:px-24"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 mb-16">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="animate-item inline-block mb-4 hover:opacity-80 transition-opacity"
            >
              <Logo className="h-10 w-auto" color="#FFFFFF" />
            </a>
            <p className="animate-item text-white/50 leading-relaxed max-w-md mb-6">
              {t('description')}
            </p>
            <a
              href="mailto:chenjian@chatmax.ntesmail.com"
              className="animate-item inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-300"
            >
              <Mail className="w-4 h-4" />
              <span>chenjian@chatmax.ntesmail.com</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="animate-item text-sm font-semibold text-white uppercase tracking-wider mb-6">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="animate-item inline-block text-white/50 hover:text-white transition-all duration-300 hover:translate-x-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="animate-item text-sm text-white/40">
              {t('copyright', { year: new Date().getFullYear() })}
            </p>
            <div className="animate-item flex items-center gap-6">
              <span className="text-sm text-white/40">
                {t('tagline')}
              </span>
            </div>
          </div>

          {/* ICP 备案标识 */}
          <div className="animate-item mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center">
            <a
              href="https://beian.miit.gov.cn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors duration-300"
            >
              <img
                src="/national-emblem.png"
                alt="国徽"
                width={14}
                height={14}
                className="h-3.5 w-3.5 object-contain"
              />
              <span>粤ICP备2023086186号</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
