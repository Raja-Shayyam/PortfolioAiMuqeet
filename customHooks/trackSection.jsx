import { useEffect, useState } from 'react';

export const useScrollSpy = (sectionIds) => {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'Home');

  useEffect(() => {
    let rafId = null;

    const updateActiveSection = () => {
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      if (!sections.length) return;

      // Header + a little visual offset
      const offset = 180;
      const scrollPosition = window.scrollY + offset;

      // Important: when user reaches bottom,
      // always activate the last section (Contact)
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      if (reachedBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      let currentSection = sections[0].id;

      for (const section of sections) {
        const sectionTop = section.offsetTop;

        if (scrollPosition >= sectionTop) {
          currentSection = section.id;
        } else {
          break;
        }
      }

      setActiveId(currentSection);
    };

    const onScroll = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(updateActiveSection);
    };

    // Initial check
    updateActiveSection();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateActiveSection);

      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [sectionIds]);

  return activeId;
};

export const handleNavClick = (id) => {
  const element = document.getElementById(id);

  if (element) {
    const headerOffset = 110;

    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY;

    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  }
};
