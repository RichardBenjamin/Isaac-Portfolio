import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? 'bg-dark-bg/80 backdrop-blur-md border-b border-[rgba(0,240,255,0.1)]'
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-[4vw] py-4">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-mono text-sm tracking-[0.15em] text-[#F4F6F8] hover:text-cyan transition-colors duration-300"
          >
            ISAAC DANIEL
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('projects')}
              className="nav-link"
            >
              WORK
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="nav-link"
            >
              ABOUT
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn-cyan px-5 py-2 rounded-full font-mono text-xs tracking-wide text-cyan"
            >
              CONTACT
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#F4F6F8] hover:text-cyan transition-colors duration-300"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[99] bg-dark-bg/95 backdrop-blur-lg transition-all duration-500 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <button
            onClick={() => scrollToSection('projects')}
            className="font-display text-3xl text-[#F4F6F8] hover:text-cyan transition-colors duration-300"
          >
            WORK
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="font-display text-3xl text-[#F4F6F8] hover:text-cyan transition-colors duration-300"
          >
            ABOUT
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-cyan-filled px-8 py-3 rounded-full font-mono text-sm tracking-wide mt-4"
          >
            CONTACT
          </button>
        </div>
      </div>
    </>
  );
}
