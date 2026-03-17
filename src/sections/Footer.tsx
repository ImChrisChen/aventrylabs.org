import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, ExternalLink } from 'lucide-react';
import Logo from '../components/Logo';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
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
    { name: '首页', href: '#hero' },
    { name: '产品', href: '#products' },
    { name: '服务', href: '#services' },
    { name: '关于', href: '#about' },
  ];

  const products = [
    { name: 'Mandly', href: 'https://mandly.app', comingSoon: true },
    { name: 'Httpeep', href: 'https://httpeep.com', comingSoon: false },
    { name: 'WebReplayer', href: 'https://webreplayer.com', comingSoon: true },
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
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
              打造精致SaaS产品，将创意转化为优雅、高性能的解决方案，助力企业蓬勃发展。
            </p>
            <a
              href="mailto:info@aventrylabs.org"
              className="animate-item inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-300"
            >
              <Mail className="w-4 h-4" />
              <span>info@aventrylabs.org</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="animate-item text-sm font-semibold text-white uppercase tracking-wider mb-6">
              快速链接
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

          {/* Products */}
          <div>
            <h4 className="animate-item text-sm font-semibold text-white uppercase tracking-wider mb-6">
              我们的产品
            </h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product.name}>
                  {product.comingSoon ? (
                    <span className="animate-item inline-flex items-center gap-2 text-white/30">
                      <span>{product.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/50">
                        即将上线
                      </span>
                    </span>
                  ) : (
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="animate-item inline-flex items-center gap-1 text-white/50 hover:text-white transition-all duration-300 hover:translate-x-1 group"
                    >
                      <span>{product.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="animate-item text-sm text-white/40">
              © {new Date().getFullYear()} Aventry Labs LLC. 保留所有权利。
            </p>
            <div className="animate-item flex items-center gap-6">
              <span className="text-sm text-white/40">
                用热情打造卓越产品
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
