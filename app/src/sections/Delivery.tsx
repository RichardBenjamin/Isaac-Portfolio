import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Delivery() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const body1Ref = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0% - 30%)
      // Right portrait card
      scrollTl.fromTo(
        portraitRef.current,
        { x: '60vw', opacity: 0, scale: 0.96 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Vertical line
      scrollTl.fromTo(
        lineRef.current,
        { scaleY: 0 },
        { scaleY: 1, ease: 'none' },
        0.05
      );

      // Left text block
      scrollTl.fromTo(
        badgeRef.current,
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(
        headlineRef.current,
        { x: '-18vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(
        body1Ref.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.14
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        portraitRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        lineRef.current,
        { scaleY: 1 },
        { scaleY: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        [badgeRef.current, headlineRef.current],
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [body1Ref.current, ctaRef.current],
        { y: 0, opacity: 1 },
        { y: '12vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
        0.72
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-dark-bg z-50 flex items-center"
    >
      {/* Left Text Block */}
      <div className="absolute left-[7vw] top-[16vh] w-[40vw]">
        {/* Badge */}
        <span ref={badgeRef} className="badge-mono block mb-6">
          DELIVERY
        </span>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="headline-display text-[clamp(34px,4.2vw,64px)] text-[#F4F6F8] mb-8"
        >
          SHIP WITH<br />CONFIDENCE
        </h2>

        {/* Body */}
        <p
          ref={body1Ref}
          className="text-[#A7AFBA] text-[clamp(14px,1.1vw,18px)] leading-relaxed mb-8 max-w-[36vw]"
        >
          From scoping to deployment, I own the frontend layer end-to-end: component systems, state management, API integration, testing, and monitoring. I aim for code that's easy to extend—and hard to break.
        </p>

        {/* CTA */}
        <a
          ref={ctaRef}
          href="#projects"
          className="inline-flex items-center gap-2 text-cyan font-mono text-sm tracking-wide hover:gap-4 transition-all duration-300"
        >
          See selected work
          <ArrowRight size={16} />
        </a>
      </div>

      {/* Vertical accent line */}
      <div
        ref={lineRef}
        className="absolute left-[48vw] top-[12vh] w-[3px] h-[76vh] bg-cyan origin-center"
        style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.4)' }}
      />

      {/* Right Portrait Card */}
      <div
        ref={portraitRef}
        className="absolute left-[52vw] top-[14vh] w-[42vw] h-[72vh] rounded-[10px] overflow-hidden border-cyan-glow"
      >
        <img
          src="/delivery_portrait.jpg"
          alt="Delivery"
          className="w-full h-full object-cover img-cyan-tint"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/50 via-transparent to-transparent" />
      </div>
    </section>
  );
}
