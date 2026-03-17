'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, Globe, Network, PlayCircle, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Products = () => {
  const t = useTranslations('products');
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const products = [
    {
      name: t('mandly.name'),
      description: t('mandly.description'),
      link: 'https://mandly.app',
      icon: <Globe className="w-8 h-8" />,
      color: '#10B981',
      comingSoon: true,
    },
    {
      name: t('httpeep.name'),
      description: t('httpeep.description'),
      link: 'https://httpeep.com',
      icon: <Network className="w-8 h-8" />,
      color: '#0066CC',
      comingSoon: false,
    },
    {
      name: t('webreplayer.name'),
      description: t('webreplayer.description'),
      link: 'https://webreplayer.com',
      icon: <PlayCircle className="w-8 h-8" />,
      color: '#6B46C1',
      comingSoon: true,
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

      // Cards stagger animation
      const cards = cardsRef.current?.querySelectorAll('.product-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0, rotateY: -15 },
          {
            y: 0,
            opacity: 1,
            rotateY: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-black"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[150px]"
          style={{ backgroundColor: 'rgba(0, 102, 204, 0.1)' }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-[150px]"
          style={{ backgroundColor: 'rgba(107, 70, 193, 0.1)' }}
        />
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-24">
        {/* Section Title */}
        <div ref={titleRef} className="mb-16 lg:mb-20">
          <span className="inline-block text-sm font-medium text-white/50 uppercase tracking-wider mb-4">
            {t('sectionTitle')}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            {t('sectionSubtitle')}
          </h2>
        </div>

        {/* Product Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 perspective-1000"
        >
          {products.map((product, index) => (
            <div
              key={product.name}
              className="product-card group relative"
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {product.comingSoon ? (
                // Coming Soon Card (not clickable)
                <div
                  className="relative h-full p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm overflow-hidden"
                >
                  {/* Coming Soon Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-white/70">
                      <Clock className="w-3 h-3" />
                      {t('comingSoon')}
                    </span>
                  </div>

                  {/* Icon */}
                  <div
                    className="relative mb-6 p-4 rounded-xl inline-block opacity-50"
                    style={{
                      backgroundColor: `${product.color}15`,
                      color: product.color,
                    }}
                  >
                    {product.icon}
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <h3 className="text-2xl font-bold text-white/70 mb-3">
                      {product.name}
                    </h3>
                    <p className="text-white/40 leading-relaxed mb-6">
                      {product.description}
                    </p>

                    {/* Coming Soon Text */}
                    <div className="flex items-center gap-2 text-sm font-medium text-white/30">
                      <span>{t('stayTuned')}</span>
                    </div>
                  </div>
                </div>
              ) : (
                // Active Product Card (clickable)
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <div
                    className="relative h-full p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 preserve-3d overflow-hidden hover:bg-white/[0.05]"
                    style={{
                      transitionTimingFunction: 'var(--ease-expo-out)',
                    }}
                  >
                    {/* Hover glow effect */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at 50% 0%, ${product.color}15 0%, transparent 70%)`,
                      }}
                    />

                    {/* Icon */}
                    <div
                      className="relative mb-6 p-4 rounded-xl inline-block transition-all duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `${product.color}15`,
                        color: product.color,
                      }}
                    >
                      {product.icon}
                    </div>

                    {/* Content */}
                    <div className="relative">
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-white transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-white/60 leading-relaxed mb-6">
                        {product.description}
                      </p>

                      {/* Link */}
                      <div className="flex items-center gap-2 text-sm font-medium transition-all duration-300 group-hover:gap-3">
                        <span
                          className="transition-colors duration-300"
                          style={{ color: product.color }}
                        >
                          {t('visit', { name: product.name })}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                          style={{ color: product.color }}
                        />
                      </div>
                    </div>

                    {/* Border glow on hover */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        boxShadow: `inset 0 0 0 1px ${product.color}30`,
                      }}
                    />
                  </div>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
