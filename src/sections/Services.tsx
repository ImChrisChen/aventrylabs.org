import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Cloud,
  Code2,
  Laptop,
  Lightbulb,
  Palette,
  Smartphone,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const services: Service[] = [
  {
    title: 'SaaS开发',
    description:
      '从概念到上线，我们打造可扩展、多租户的SaaS应用，助力企业成长。采用最新技术栈，确保产品的高性能和可靠性。',
    icon: <Cloud className="w-7 h-7" />,
  },
  {
    title: '网页应用开发',
    description:
      '响应式、高性能的网页应用，在任何设备上都能提供卓越体验。使用React、Vue等现代框架，打造流畅的用户界面。',
    icon: <Code2 className="w-7 h-7" />,
  },
  {
    title: '移动应用开发',
    description:
      '原生和跨平台移动应用，让用户随时随地保持连接和参与。iOS和Android双平台覆盖，一次开发多端运行。',
    icon: <Smartphone className="w-7 h-7" />,
  },
  {
    title: 'UI/UX设计',
    description:
      '以用户为中心的设计，将可用性与视觉卓越完美融合。从线框图到高保真原型，打造令人惊艳的用户体验。',
    icon: <Palette className="w-7 h-7" />,
  },
  {
    title: '技术咨询',
    description:
      '战略指导，帮助您做出正确的技术决策，推动业务前进。架构设计、技术选型、性能优化，全方位专业支持。',
    icon: <Lightbulb className="w-7 h-7" />,
  },
  {
    title: 'DevOps与云',
    description:
      '简化部署、基础设施管理和云优化，提升效率。CI/CD流水线、容器化、云原生架构，让开发运维更高效。',
    icon: <Laptop className="w-7 h-7" />,
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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
            我们的服务
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            我们提供的助力
          </h2>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto">
            从产品设计到技术实现，我们提供全方位的软件开发服务，
            帮助您将创意转化为现实。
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
              className="service-card group relative"
              style={{
                // marginTop: index % 3 === 1 ? '30px' : '0',
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div
                className="relative h-full p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 overflow-hidden"
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                }}
              >
                {/* Hover background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <div className="relative mb-6 p-4 rounded-xl inline-block bg-white/5 text-white/80 transition-all duration-300 group-hover:bg-[#0066CC]/20 group-hover:text-[#0066CC] group-hover:scale-110">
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
