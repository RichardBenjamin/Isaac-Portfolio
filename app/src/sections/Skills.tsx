import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'Material-UI'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'Docker', 'Figma', 'Vercel', 'Jest', 'CI/CD'],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            end: 'top 45%',
            scrub: true,
          }
        }
      );

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.skill-category');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              end: 'top 40%',
              scrub: true,
            }
          }
        );
      }

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-dark-bg z-[70] py-[12vh] px-[7vw]"
    >
      {/* Ambient glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vh] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,240,255,0.08) 0%, transparent 60%)',
          filter: 'blur(100px)',
        }}
      />

      {/* Header */}
      <div ref={headerRef} className="mb-16 relative z-10">
        <h2 className="headline-display text-[clamp(34px,4.2vw,64px)] text-[#F4F6F8] mb-4">
          CAPABILITIES
        </h2>
        <p className="text-[#A7AFBA] text-[clamp(14px,1.1vw,18px)] max-w-[40vw]">
          A stack chosen for reliability, developer experience, and shipping speed.
        </p>
      </div>

      {/* Skills Grid */}
      <div
        ref={cardsRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10"
      >
        {skillCategories.map((category, idx) => (
          <div
            key={idx}
            className="skill-category bg-dark-card border border-[rgba(0,240,255,0.18)] rounded-[10px] p-8 hover:border-[rgba(0,240,255,0.5)] hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="font-display text-xl font-semibold text-cyan mb-6">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, skillIdx) => (
                <span
                  key={skillIdx}
                  className="px-4 py-2 bg-dark-bg border border-[rgba(0,240,255,0.2)] rounded-full text-[#F4F6F8] text-sm font-mono tracking-wide"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
