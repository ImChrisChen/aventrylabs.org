import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, Zap, Users, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: <Zap className="w-5 h-5" />, value: '10+', label: '年行业经验' },
  { icon: <Users className="w-5 h-5" />, value: '50+', label: '成功项目' },
  { icon: <Award className="w-5 h-5" />, value: '3', label: '核心产品' },
  { icon: <Target className="w-5 h-5" />, value: '100%', label: '客户满意度' },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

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
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Stats animation
      const statItems = statsRef.current?.querySelectorAll('.stat-item');
      if (statItems) {
        gsap.fromTo(
          statItems,
          { y: 40, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Decorative elements parallax
      const decorElements = decorRef.current?.querySelectorAll('.decor-element');
      if (decorElements) {
        decorElements.forEach((el, index) => {
          gsap.to(el, {
            y: -40 - index * 20,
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
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-black overflow-hidden"
    >
      {/* Decorative elements */}
      <div ref={decorRef} className="absolute inset-0 pointer-events-none">
        <div
          className="decor-element absolute top-20 right-10 w-64 h-64 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(0,102,204,0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="decor-element absolute bottom-20 left-10 w-48 h-48 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(107,70,193,0.3) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
        />
        <div className="decor-element absolute top-1/2 right-1/4 w-3 h-3 bg-white/20 rounded-full animate-float" />
        <div className="decor-element absolute top-1/3 left-1/4 w-2 h-2 bg-white/10 rounded-full animate-float-slow" />
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <div ref={contentRef}>
            <span className="animate-item inline-block text-sm font-medium text-white/50 uppercase tracking-wider mb-4">
              关于我们
            </span>
            <h2 className="animate-item text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-8">
              热衷于打造
              <br />
              <span className="text-gradient">卓越产品</span>
            </h2>
            <div className="animate-item space-y-4 text-white/70 leading-relaxed mb-8">
              <p>
                在Aventry Labs，我们相信伟大的软件是艺术与科学的结合。我们的开发者和设计师团队孜孜不倦地工作，创造出不仅功能完美，而且使用愉悦的产品。
              </p>
              <p>
                从Mandly的语言学习创新，到Httpeep的开发工具，再到WebReplayer的用户体验分析，我们始终致力于解决真实世界的问题，让技术为人类服务。
              </p>
              <p>
                我们的使命是通过精心设计的软件产品，帮助个人和企业实现他们的目标，让复杂的任务变得简单，让枯燥的过程变得有趣。
              </p>
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="animate-item inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-medium transition-all duration-300 hover:bg-white/90 hover:scale-105"
              style={{ transitionTimingFunction: 'var(--ease-spring)' }}
            >
              了解更多关于我们
            </a>
          </div>

          {/* Stats Grid */}
          <div ref={statsRef} className="grid grid-cols-2 gap-4 lg:gap-6">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="stat-item group relative p-6 lg:p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 hover:bg-white/[0.05] hover:border-white/20"
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                  marginTop: index % 2 === 1 ? '20px' : '0',
                }}
              >
                <div className="mb-4 p-3 rounded-lg bg-white/5 text-white/60 transition-all duration-300 group-hover:bg-[#0066CC]/20 group-hover:text-[#0066CC] inline-block">
                  {stat.icon}
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
