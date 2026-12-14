'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChatIcon, MoonIcon, SunIcon } from '@/components/ui/Icons';
import { useSiteSettings } from '@/features/site/components/SiteSettingsProvider';
import { sectionSlug } from '@/features/site/config';
import type { SectionConfig } from '@/features/site/types';

type Indicator = {
  left: number;
  width: number;
  top: number;
  height: number;
  opacity: number;
};

/** Floating pill menu with a sliding highlight that follows the section in view. */
export default function Nav({ sections }: { sections: SectionConfig[] }) {
  const pathname = usePathname();
  const { settings, toggleTheme } = useSiteSettings();
  const links = [{ id: 'home', label: 'Home' }, ...sections.filter((item) => item.nav)];
  const idKey = links.map((link) => link.id).join('|');
  const boxRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('home');
  const [indicator, setIndicator] = useState<Indicator>({
    left: 0,
    width: 0,
    top: 0,
    height: 0,
    opacity: 0,
  });
  const hasContact = sections.some((item) => item.id === 'contact');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    document
      .querySelectorAll('main section[id]')
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [idKey, pathname]);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const place = (scroll: boolean) => {
      const link = box?.querySelector<HTMLElement>(`[data-nav-id="${active}"]`);
      if (!box || !link) return;
      setIndicator({
        left: link.offsetLeft,
        width: link.offsetWidth,
        top: link.offsetTop,
        height: link.offsetHeight,
        opacity: 1,
      });
      if (scroll && box.scrollTo)
        box.scrollTo({ left: Math.max(0, link.offsetLeft - 24), behavior: 'smooth' });
    };
    place(true);
    const onResize = () => place(false);
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active, idKey]);

  return (
    <div className="sticky top-3.5 z-50 mx-auto max-w-[1000px] max-[1000px]:top-2">
      <nav
        className="relative isolate flex items-center gap-2 rounded-full border border-[color:var(--line)] bg-[color:var(--card)] p-2"
        id="pillnav"
        aria-label="Main">
        <div
          className="relative flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          id="plinks"
          ref={boxRef}>
          <span
            className="pointer-events-none absolute z-0 rounded-full border border-[color:var(--line-strong)] bg-[color-mix(in_srgb,var(--text)_6%,transparent)] opacity-0 transition-[left,width,opacity] duration-300"
            id="pind"
            style={indicator}
          />
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.id === 'home' ? '/' : `/${sectionSlug(link.id as SectionConfig['id'])}`}
              data-nav-id={link.id}
              aria-current={active === link.id ? 'true' : 'false'}
              className="relative z-[1] flex-none rounded-full border border-transparent px-3 py-2.5 font-[family-name:var(--display)] text-sm font-medium text-[color:var(--muted)] no-underline transition-colors hover:text-[color:var(--text)] aria-[current=true]:text-[color:var(--text)] sm:px-5">
              {link.label}
            </Link>
          ))}
        </div>
        {settings.features.themeToggle ? (
          <button
            className="grid size-11 flex-none place-items-center rounded-full border border-transparent bg-transparent text-[color:var(--muted)] transition-colors hover:border-[color:var(--line-strong)] hover:text-[color:var(--text)] [&>svg]:size-[19px]"
            id="theme"
            type="button"
            aria-label="Switch between dark and light theme"
            onClick={toggleTheme}>
            <MoonIcon className="hidden dark:block" />
            <SunIcon className="block dark:hidden" />
          </button>
        ) : null}
        {hasContact ? (
          <Link
            className="hidden flex-none items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[color:var(--g1)] to-[color:var(--g2)] px-[22px] py-3 font-[family-name:var(--display)] text-sm font-semibold text-[color:var(--on-grad)] no-underline transition-transform hover:-translate-y-px min-[861px]:inline-flex"
            href="/contact"
            scroll={false}>
            Let&apos;s Talk <ChatIcon className="size-4" />
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
