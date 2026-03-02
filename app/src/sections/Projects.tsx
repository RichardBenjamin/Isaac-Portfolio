import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    tech: 'React • Node • PostgreSQL',
    image: '/project_01.jpg',
    description: 'Full-featured online store with cart, checkout, and admin dashboard.',
  },
  {
    id: 2,
    title: 'SaaS Dashboard',
    tech: 'Next.js • TypeScript • Prisma',
    image: '/project_02.jpg',
    description: 'Analytics dashboard with real-time data visualization and reporting.',
  },
  {
    id: 3,
    title: 'Real-Time Chat App',
    tech: 'Socket.io • Express • MongoDB',
    image: '/project_03.jpg',
    description: 'Messaging platform with rooms, typing indicators, and file sharing.',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.7,
        }
      });

      // ENTRANCE (0% - 30%)
      // Header
      scrollTl.fromTo(
        headerRef.current,
        { y: '-10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      // Track entrance
      scrollTl.fromTo(
        track,
        { x: '10vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Horizontal scroll during SETTLE and EXIT
      // Card width + gap = 62vw + 4vw = 66vw
      const totalScroll = (projects.length - 1) * 66;
      
      scrollTl.fromTo(
        track,
        { x: 0 },
        { x: `-${totalScroll}vw`, ease: 'none' },
        0.3
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        headerRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        track,
        { opacity: 1 },
        { opacity: 0.35, ease: 'power2.in' },
        0.85
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-pinned bg-dark-bg z-[60] flex flex-col"
    >
      {/* Background grid */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Header */}
      <div
        ref={headerRef}
        className="absolute left-[7vw] top-[10vh] z-10"
      >
        <h2 className="headline-display text-[clamp(34px,4.2vw,64px)] text-[#F4F6F8] mb-4">
          SELECTED WORK
        </h2>
        <p className="text-[#A7AFBA] text-[clamp(14px,1.1vw,18px)] max-w-[34vw]">
          A few builds I'm proud of—focused on performance, UX, and real-world impact.
        </p>
      </div>

      {/* Horizontal Track */}
      <div className="absolute left-[7vw] top-[30vh] w-[86vw] h-[56vh] overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-[4vw] h-full"
          style={{ width: `${projects.length * 66}vw` }}
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative w-[62vw] h-[52vh] rounded-[10px] overflow-hidden border-cyan-glow group cursor-pointer flex-shrink-0"
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover img-cyan-tint transition-transform duration-500 group-hover:scale-105"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="font-display text-[clamp(24px,2.5vw,40px)] font-bold text-[#F4F6F8] mb-2">
                  {project.title}
                </h3>
                <p className="font-mono text-sm text-cyan tracking-wide mb-3">
                  {project.tech}
                </p>
                <p className="text-[#A7AFBA] text-[clamp(13px,1vw,16px)] mb-4 max-w-[40vw]">
                  {project.description}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-cyan font-mono text-sm tracking-wide hover:gap-4 transition-all duration-300"
                >
                  View case study
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-[6vh] left-1/2 -translate-x-1/2 flex items-center gap-2 text-[#A7AFBA] font-mono text-xs tracking-wide">
        <span>Scroll to explore</span>
        <ArrowRight size={14} className="animate-pulse" />
      </div>
    </section>
  );
}
