'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslations } from 'next-intl';
import {
  Cloud,
  Code2,
  Laptop,
  Lightbulb,
  Palette,
  Smartphone,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const t = useTranslations('services');
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: t('saas.title'),
      description: t('saas.description'),
      icon: <Cloud className="w-7 h-7" />,
    },
    {
      title: t('webapp.title'),
      description: t('webapp.description'),
      icon: <Code2 className="w-7 h-7" />,
    },
    {
      title: t('mobile.title'),
      description: t('mobile.description'),
      icon: <Smartphone className="w-7 h-7" />,
    },
    {
      title: t('uiux.title'),
      description: t('uiux.description'),
      icon: <Palette className="w-7 h-7" />,
    },
    {
      title: t('consulting.title'),
      description: t('consulting.description'),
      icon: <Lightbulb className="w-7 h-7" />,
    },
    {
      title: t('devops.title'),
      description: t('devops.description'),
      icon: <Laptop className="w-7 h-7" />,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Cards flip-in animation
      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { rotateX: 90, opacity: 0, transformOrigin: 'center bottom' },
          {
            rotateX: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Parallax effect for cards
      if (cards) {
        cards.forEach((card, index) => {
          const speed = index % 2 === 0 ? 30 : 50;
          gsap.to(card, {
            y: -speed,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#0A0A0A] dot-pattern"
    >
      {/* Pattern pulse animation overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 animate-pulse"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 50%)',
            animationDuration: '4s',
          }}
        />
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-24">
        {/* Section Title */}
        <div ref={titleRef} className="mb-16 lg:mb-20 text-center">
          <span className="inline-block text-sm font-medium text-white/50 uppercase tracking-wider mb-4">
            {t('sectionTitle')}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            {t('sectionSubtitle')}
          </h2>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto">
            {t('sectionDescription')}
          </p>
        </div>

        {/* Service Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 perspective-1000"
        >
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card group relative h-full"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div
                className="relative h-full p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 overflow-hidden flex flex-col"
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                }}
              >
                {/* Hover background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <div className="relative mb-6 p-4 w-16 h-16 rounded-xl inline-block bg-white/5 text-white/80 transition-all duration-300 group-hover:bg-[#0066CC]/20 group-hover:text-[#0066CC] group-hover:scale-110">
                  {service.icon}
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-xl font-bold text-white mb-3 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>

                {/* Border glow on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-2xl" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
