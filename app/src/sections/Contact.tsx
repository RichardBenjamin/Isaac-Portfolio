import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Github, Linkedin, FileText, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );

      // Body animation
      gsap.fromTo(
        bodyRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bodyRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true,
          }
        }
      );

      // CTA animation
      gsap.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: true,
          }
        }
      );

      // Links animation
      gsap.fromTo(
        linksRef.current?.children || [],
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: linksRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: true,
          }
        }
      );

      // Footer animation
      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
            end: 'top 80%',
            scrub: true,
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-dark-bg z-[90] min-h-screen flex flex-col"
    >
      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center px-[7vw] py-[12vh]">
        {/* Ambient glow */}
        <div
          className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[50vw] h-[40vh] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(0,240,255,0.1) 0%, transparent 60%)',
            filter: 'blur(100px)',
          }}
        />

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="headline-display text-[clamp(40px,5vw,80px)] text-[#F4F6F8] mb-6 max-w-[60vw]"
        >
          LET'S BUILD<br />SOMETHING GREAT.
        </h2>

        {/* Body */}
        <p
          ref={bodyRef}
          className="text-[#A7AFBA] text-[clamp(14px,1.1vw,18px)] leading-relaxed mb-10 max-w-[40vw]"
        >
          If you have a project, a role, or an idea—send me a message. I typically reply within 24 hours.
        </p>

        {/* CTA */}
        <div ref={ctaRef} className="mb-12">
          <a
            href="mailto:tissan300@gmail.com"
            className="btn-cyan-filled px-8 py-4 rounded-full font-mono text-sm tracking-wide inline-flex items-center gap-3"
          >
            <Mail size={18} />
            Send an Email
          </a>
        </div>

        {/* Links */}
        <div ref={linksRef} className="flex flex-wrap gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#A7AFBA] hover:text-cyan transition-colors duration-300 font-mono text-sm tracking-wide"
          >
            <Github size={18} />
            GitHub
            <ArrowUpRight size={14} />
          </a>
          <a
            href="https://linkedin.com/in/isaac-daniel-54ba8a225"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#A7AFBA] hover:text-cyan transition-colors duration-300 font-mono text-sm tracking-wide"
          >
            <Linkedin size={18} />
            LinkedIn
            <ArrowUpRight size={14} />
          </a>
          <a
            href="#"
            className="flex items-center gap-2 text-[#A7AFBA] hover:text-cyan transition-colors duration-300 font-mono text-sm tracking-wide"
          >
            <FileText size={18} />
            Resume
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      {/* Footer */}
      <div
        ref={footerRef}
        className="border-t border-[rgba(0,240,255,0.1)] py-8 px-[7vw]"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-[#A7AFBA] tracking-wide">
            © 2026 ISAAC DANIEL. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono text-xs text-[#A7AFBA] tracking-wide">
            DESIGNED & BUILT WITH PASSION
          </p>
        </div>
      </div>
    </section>
  );
}
