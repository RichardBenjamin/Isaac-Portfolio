import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    type: 'work',
    title: 'Frontend Developer',
    company: 'Ihifix',
    period: 'Jul 2023 – Present',
    description: 'Built responsive UIs, integrated REST APIs, improved performance, and collaborated with cross-functional teams to deliver high-quality web applications.',
  },
  {
    type: 'work',
    title: 'Web Developer',
    company: 'Freelance',
    period: '2021 – 2023',
    description: 'Delivered landing pages and internal tools for small businesses; focused on accessibility and mobile-first design.',
  },
  {
    type: 'education',
    title: 'B.Sc Computer Science',
    company: 'Kaduna State University',
    period: '2020 – 2025',
    description: 'Comprehensive study of programming fundamentals, data structures, algorithms, and software engineering principles.',
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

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

      // Timeline line draw
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 70%',
            end: 'bottom 40%',
            scrub: true,
          }
        }
      );

      // Experience cards
      const cards = timelineRef.current?.querySelectorAll('.experience-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 65%',
              end: 'top 30%',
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
      className="relative bg-dark-bg z-[80] py-[12vh] px-[7vw]"
    >
      {/* Header */}
      <div ref={headerRef} className="mb-16">
        <h2 className="headline-display text-[clamp(34px,4.2vw,64px)] text-[#F4F6F8] mb-4">
          EXPERIENCE
        </h2>
        <p className="text-[#A7AFBA] text-[clamp(14px,1.1vw,18px)] max-w-[40vw]">
          My professional journey and the places that shaped my craft.
        </p>
      </div>

      {/* Timeline */}
      <div ref={timelineRef} className="relative pl-[5vw]">
        {/* Vertical line */}
        <div
          ref={lineRef}
          className="absolute left-0 top-0 w-[3px] h-full bg-gradient-to-b from-cyan to-transparent origin-top"
          style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.4)' }}
        />

        {/* Experience cards */}
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="experience-card relative bg-dark-card border-l-[3px] border-cyan rounded-r-[10px] p-8 ml-0 hover:bg-[#13171d] transition-colors duration-300"
            >
              {/* Icon */}
              <div className="absolute -left-[calc(2.5vw+12px)] top-8 w-6 h-6 rounded-full bg-dark-bg border-2 border-cyan flex items-center justify-center">
                {exp.type === 'work' ? (
                  <Briefcase size={12} className="text-cyan" />
                ) : (
                  <GraduationCap size={12} className="text-cyan" />
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F4F6F8] mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-cyan font-mono text-sm tracking-wide mb-2">
                    {exp.company}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#A7AFBA] tracking-wide">
                  {exp.period}
                </span>
              </div>
              <p className="text-[#A7AFBA] text-[clamp(13px,1vw,16px)] leading-relaxed mt-4">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
