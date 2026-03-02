import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Collaboration() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const body1Ref = useRef<HTMLParagraphElement>(null);
  const body2Ref = useRef<HTMLParagraphElement>(null);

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
      // Left portrait card
      scrollTl.fromTo(
        portraitRef.current,
        { x: '-60vw', opacity: 0, scale: 0.96 },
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

      // Right text block
      scrollTl.fromTo(
        badgeRef.current,
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(
        headlineRef.current,
        { x: '18vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(
        [body1Ref.current, body2Ref.current],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
        0.14
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        portraitRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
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
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [body1Ref.current, body2Ref.current],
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
      className="section-pinned bg-dark-bg z-40 flex items-center"
    >
      {/* Left Portrait Card */}
      <div
        ref={portraitRef}
        className="absolute left-[6vw] top-[14vh] w-[42vw] h-[72vh] rounded-[10px] overflow-hidden border-cyan-glow"
      >
        <img
          src="/collab_portrait.jpg"
          alt="Collaboration"
          className="w-full h-full object-cover img-cyan-tint"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/50 via-transparent to-transparent" />
      </div>

      {/* Vertical accent line */}
      <div
        ref={lineRef}
        className="absolute left-[50vw] top-[12vh] w-[3px] h-[76vh] bg-cyan origin-center"
        style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.4)' }}
      />

      {/* Right Text Block */}
      <div className="absolute left-[54vw] top-[16vh] w-[40vw]">
        {/* Badge */}
        <span ref={badgeRef} className="badge-mono block mb-6">
          COLLABORATION
        </span>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="headline-display text-[clamp(34px,4.2vw,64px)] text-[#F4F6F8] mb-8"
        >
          BUILT WITH<br />TEAMS
        </h2>

        {/* Body */}
        <p
          ref={body1Ref}
          className="text-[#A7AFBA] text-[clamp(14px,1.1vw,18px)] leading-relaxed mb-6 max-w-[36vw]"
        >
          I work closely with designers, product owners, and backend engineers to turn ideas into working software—fast. Clear communication, tight feedback loops, and pragmatic trade-offs keep us shipping.
        </p>

        <p
          ref={body2Ref}
          className="text-[#A7AFBA] text-[clamp(14px,1.1vw,18px)] leading-relaxed max-w-[36vw]"
        >
          Remote or on-site, I prioritize momentum without sacrificing quality.
        </p>
      </div>
    </section>
  );
}
