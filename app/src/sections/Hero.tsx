import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Vertical line draw
      tl.fromTo(
        lineRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 0.8, transformOrigin: 'top' },
        0
      );

      // Name reveal with split effect
      tl.fromTo(
        nameRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        0.2
      );

      // Role
      tl.fromTo(
        roleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        0.4
      );

      // Body text
      tl.fromTo(
        bodyRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        0.5
      );

      // Meta label
      tl.fromTo(
        metaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.6
      );

      // CTA buttons
      tl.fromTo(
        ctaRef.current?.children || [],
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1 },
        0.7
      );

      // Portrait slide in
      tl.fromTo(
        portraitRef.current,
        { x: '18vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, duration: 1 },
        0.3
      );

      // Scroll-driven EXIT animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([nameRef.current, roleRef.current, bodyRef.current, metaRef.current], {
              opacity: 1, x: 0, y: 0
            });
            gsap.set(ctaRef.current?.children || [], { opacity: 1, y: 0 });
            gsap.set(portraitRef.current, { opacity: 1, x: 0, scale: 1 });
            gsap.set(orbRef.current, { opacity: 0.18, scale: 1 });
          }
        }
      });

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        nameRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [roleRef.current, bodyRef.current, metaRef.current],
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        ctaRef.current?.children || [],
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
        0.74
      );

      scrollTl.fromTo(
        portraitRef.current,
        { x: 0, scale: 1, opacity: 1 },
        { x: '12vw', scale: 1.06, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        orbRef.current,
        { scale: 1, opacity: 0.18 },
        { scale: 1.15, opacity: 0, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-dark-bg z-10 flex items-center"
    >
      {/* Ambient glow orb */}
      <div
        ref={orbRef}
        className="absolute left-[60vw] top-[30vh] w-[34vw] h-[34vw] rounded-full orb-pulse pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,240,255,0.18) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Vertical accent line */}
      <div
        ref={lineRef}
        className="absolute left-[2.2vw] top-[18vh] w-[3px] h-[64vh] bg-cyan origin-top"
        style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.5)' }}
      />

      {/* Left content */}
      <div className="absolute left-[7vw] top-[22vh] w-[40vw]">
        {/* Name */}
        <h1
          ref={nameRef}
          className="headline-display text-[clamp(44px,6vw,84px)] text-[#F4F6F8] mb-6"
        >
          ISAAC<br />DANIEL
        </h1>

        {/* Role */}
        <p
          ref={roleRef}
          className="font-display text-[clamp(18px,2vw,28px)] text-cyan font-semibold tracking-wide mb-4"
        >
          Fullstack Web Developer
        </p>

        {/* Body */}
        <p
          ref={bodyRef}
          className="text-[#A7AFBA] text-[clamp(14px,1.1vw,18px)] leading-relaxed max-w-[34vw] mb-6"
        >
          I build fast, accessible, and visually striking web apps—from interactive UI to scalable APIs.
        </p>

        {/* Meta label */}
        <p
          ref={metaRef}
          className="font-mono text-xs tracking-[0.12em] text-[#A7AFBA] mb-8"
        >
          BASED IN KADUNA, NG • OPEN TO REMOTE
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex gap-4">
          <a
            href="#projects"
            className="btn-cyan-filled px-6 py-3 rounded-full font-mono text-sm tracking-wide flex items-center gap-2"
          >
            View Projects
            <ArrowRight size={16} />
          </a>
          <a
            href="#contact"
            className="btn-cyan px-6 py-3 rounded-full font-mono text-sm tracking-wide flex items-center gap-2 text-cyan"
          >
            <Mail size={16} />
            Contact Me
          </a>
        </div>
      </div>

      {/* Right portrait */}
      <div
        ref={portraitRef}
        className="absolute left-[52vw] top-[14vh] w-[42vw] h-[72vh] rounded-[10px] overflow-hidden border-cyan-glow"
      >
        <img
          src="/hero_portrait.jpg"
          alt="Isaac Daniel"
          className="w-full h-full object-cover img-cyan-tint"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 via-transparent to-transparent" />
      </div>
    </section>
  );
}
