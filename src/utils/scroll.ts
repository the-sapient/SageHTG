/**
 * Smoothly scrolls to a section while accounting for the fixed Navbar
 * and sticky offer bar so headings and payment details are never obscured.
 */
export function scrollToSection(sectionId: string): void {
  if (sectionId === 'hero' || sectionId === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const el = document.getElementById(sectionId);
  if (!el) return;

  // Measure only the top bar inside <header> so an open mobile dropdown never skews the offset
  const headerTopBar = document.querySelector('header > div');
  const stickyBar = document.getElementById('hero');
  const headerHeight = headerTopBar ? headerTopBar.getBoundingClientRect().height : 64;
  const stickyHeight = stickyBar ? stickyBar.getBoundingClientRect().height : 0;
  const offset = headerHeight + stickyHeight + 16;

  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: 'smooth',
  });
}
