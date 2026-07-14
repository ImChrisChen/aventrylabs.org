'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslations } from 'next-intl';
import { Mail, ArrowRight, Copy, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const t = useTranslations('contact');
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLAnchorElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.animate-item') || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Email glow pulse
      gsap.to(emailRef.current, {
        boxShadow: '0 0 40px rgba(0, 102, 204, 0.3)',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText('chenjian@chatmax.ntesmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-gradient-to-b from-black to-[#0A0A0A]"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(0,102,204,0.15) 0%, transparent 60%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-24">
        <div
          ref={contentRef}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="animate-item text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            {t('title')}
          </h2>
          <p className="animate-item text-lg md:text-xl text-white/60 mb-12 leading-relaxed">
            {t('description')}
          </p>

          {/* Email */}
          <div className="animate-item mb-12">
            <a
              ref={emailRef}
              href="mailto:chenjian@chatmax.ntesmail.com"
              className="group inline-flex items-center gap-4 px-8 py-5 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 hover:bg-white/[0.05] hover:border-white/20"
              style={{
                transitionTimingFunction: 'var(--ease-expo-out)',
              }}
            >
              <Mail className="w-6 h-6 text-[#0066CC]" />
              <span className="text-xl md:text-2xl font-medium text-white">
                chenjian@chatmax.ntesmail.com
              </span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  copyEmail();
                }}
                className="p-2 rounded-lg bg-white/5 text-white/40 transition-all duration-300 hover:bg-white/10 hover:text-white"
                title={t('copyTooltip')}
              >
                {copied ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </a>
            {copied && (
              <p className="mt-3 text-sm text-green-500 animate-pulse">
                {t('copySuccess')}
              </p>
            )}
          </div>

          {/* CTA Button */}
          <a
            href="mailto:chenjian@chatmax.ntesmail.com"
            className="animate-item inline-flex items-center gap-3 px-10 py-5 bg-white text-black rounded-full font-medium text-lg transition-all duration-300 hover:bg-white/90 hover:scale-105 group"
            style={{
              transitionTimingFunction: 'var(--ease-spring)',
              animation: 'pulse-scale 2s ease-in-out infinite',
            }}
          >
            <span>{t('cta')}</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          {/* Additional info */}
          <p className="animate-item mt-12 text-sm text-white/40">
            {t('replyTime')}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes pulse-scale {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
      `}</style>
    </section>
  );
};

export default Contact;
