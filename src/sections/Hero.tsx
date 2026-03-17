'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface Particle {
  id: number;
  size: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
  opacity: number;
}

const Hero = () => {
  const t = useTranslations('hero');
  const heroRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);
  const titleLine3Ref = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title line animations with clip-path reveal
      gsap.fromTo(
        titleLine1Ref.current,
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.8, delay: 0.3, ease: 'expo.out' }
      );

      gsap.fromTo(
        titleLine2Ref.current,
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.8, delay: 0.45, ease: 'expo.out' }
      );

      gsap.fromTo(
        titleLine3Ref.current,
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.8, delay: 0.6, ease: 'expo.out' }
      );

      // Subtitle fade in
      gsap.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.9, ease: 'expo.out' }
      );

      // CTA buttons
      gsap.fromTo(
        ctaRef.current?.children || [],
        { y: 40, scale: 0.9, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, delay: 1.1, ease: 'back.out(1.7)' }
      );

      // Parallax scroll effect - subtle movement
      gsap.to(titleLine1Ref.current, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '60% top',
          scrub: true,
        },
      });

      gsap.to(titleLine2Ref.current, {
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '60% top',
          scrub: true,
        },
      });

      gsap.to(titleLine3Ref.current, {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '60% top',
          scrub: true,
        },
      });

      gsap.to(subtitleRef.current, {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '50% top',
          scrub: true,
        },
      });

      gsap.to(ctaRef.current, {
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '40% top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Generate random particles on client only to avoid hydration mismatch
  useEffect(() => {
    const generatedParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: Math.random() * 8 + 4,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 15,
      duration: Math.random() * 10 + 15,
      opacity: Math.random() * 0.2 + 0.1,
    }));
    setParticles(generatedParticles);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center overflow-hidden gradient-mesh"
    >
      {/* Animated background particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              backgroundColor: particle.id % 3 === 0 ? 'rgba(0, 102, 204, 0.3)' : 
                              particle.id % 3 === 1 ? 'rgba(107, 70, 193, 0.3)' : 
                              'rgba(255, 255, 255, 0.2)',
              opacity: particle.opacity,
              animation: `particle-drift ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Decorative geometric shapes */}
      <div className="absolute top-20 right-20 w-32 h-32 border border-white/5 rounded-full animate-float-slow" />
      <div className="absolute bottom-40 right-40 w-20 h-20 border border-white/5 rotate-45 animate-float" />
      <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-white/10 rounded-full animate-float-fast" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-24 py-32">
        <div className="max-w-5xl perspective-1000">
          <div className="preserve-3d" style={{ transform: 'rotateY(-2deg)' }}>
            {/* Title */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight mb-8">
              <span
                ref={titleLine1Ref}
                className="block text-white"
                style={{ letterSpacing: '-0.02em' }}
              >
                {t('title.line1')}
              </span>
              <span
                ref={titleLine2Ref}
                className="block text-white animate-pulse-glow"
                style={{ letterSpacing: '-0.02em' }}
              >
                {t('title.line2')}
              </span>
              <span
                ref={titleLine3Ref}
                className="block text-white"
                style={{ letterSpacing: '-0.02em' }}
              >
                {t('title.line3')}
              </span>
            </h1>

            {/* Subtitle */}
            <p
              ref={subtitleRef}
              className="text-lg md:text-xl text-white/70 max-w-2xl mb-12 leading-relaxed"
            >
              {t('subtitle')}
            </p>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection('#products')}
                className="group btn-primary flex items-center gap-2"
              >
                <span>{t('cta.explore')}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollToSection('#services')}
                className="btn-secondary flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t('cta.services')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default Hero;
