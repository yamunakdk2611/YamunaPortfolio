'use client';

import Link from 'next/link';
import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

import { ArrowIcon } from '@/components/ui/Icons';
import Reveal from '@/components/ui/Reveal';
import { PASTELS } from '@/features/site/config';
import { isImageSource, safeUrl } from '@/lib/utils';

import type { Project } from '../types';

const canTilt = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {children}
    </svg>
  );
}

function Art() {
  return (
    <Svg>
      <rect
        className="fill-white opacity-70"
        x="52"
        y="96"
        width="132"
        height="236"
        rx="26"
      />
      <rect className="fill-white" x="118" y="76" width="156" height="256" rx="28" />
      <circle
        className="fill-[color-mix(in_srgb,var(--c1)_68%,#5b3a8c)]"
        cx="196"
        cy="128"
        r="22"
      />
      <rect
        className="fill-[color-mix(in_srgb,var(--c1)_78%,#000)]"
        x="146"
        y="168"
        width="100"
        height="10"
        rx="5"
      />
      <rect
        className="fill-[color-mix(in_srgb,var(--c1)_78%,#000)]"
        x="158"
        y="188"
        width="76"
        height="8"
        rx="4"
      />
      <rect
        className="fill-[color-mix(in_srgb,var(--c1)_68%,#5b3a8c)]"
        x="146"
        y="238"
        width="18"
        height="46"
        rx="6"
      />
      <rect
        className="fill-[color-mix(in_srgb,var(--c1)_78%,#000)]"
        x="172"
        y="222"
        width="18"
        height="62"
        rx="6"
      />
      <rect
        className="fill-[color-mix(in_srgb,var(--c1)_68%,#5b3a8c)]"
        x="198"
        y="250"
        width="18"
        height="34"
        rx="6"
      />
      <rect
        className="fill-[color-mix(in_srgb,var(--c1)_78%,#000)]"
        x="224"
        y="232"
        width="18"
        height="52"
        rx="6"
      />
      <rect
        className="fill-white opacity-40"
        x="250"
        y="120"
        width="104"
        height="190"
        rx="24"
      />
      <circle
        className="fill-[color-mix(in_srgb,var(--c1)_68%,#5b3a8c)]"
        cx="278"
        cy="152"
        r="8"
      />
      <rect className="fill-white" x="268" y="180" width="66" height="9" rx="4.5" />
      <rect className="fill-white" x="268" y="200" width="48" height="9" rx="4.5" />
    </Svg>
  );
}

type ProjectCardProps = {
  project: Project;
  index: number;
  className?: string;
};

export default function ProjectCard({
  project,
  index,
  className = '',
}: ProjectCardProps) {
  const ref = useRef<HTMLElement>(null);
  const color = PASTELS[index % PASTELS.length];
  const hasImage = isImageSource(project.image);

  const detailsUrl = project.slug ? `/projects/${encodeURIComponent(project.slug)}` : '';

  const onMove = (event: PointerEvent<HTMLElement>) => {
    const element = ref.current;

    if (!element || !canTilt()) return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.transform = `
      perspective(1000px)
      rotateX(${(-y * 5).toFixed(2)}deg)
      rotateY(${(x * 6).toFixed(2)}deg)
      translateY(-4px)
    `;
  };

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = '';
    }
  };

  return (
    <Reveal
      as="article"
      ref={ref}
      data-cursor-hover
      className={`group relative isolate aspect-[1.15] w-full overflow-hidden rounded-[20px] border border-transparent bg-[var(--c1)] text-[#2a1b33] transition-transform duration-300 hover:-translate-y-1 after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] after:bg-[linear-gradient(to_top,var(--c1)_36%,color-mix(in_srgb,var(--c1)_72%,transparent)_58%,transparent_84%)] after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100 focus-within:after:opacity-100 max-[639px]:aspect-[1.02] sm:aspect-[1.1] lg:aspect-[1.28] ${
        hasImage
          ? 'text-white after:bg-[linear-gradient(to_top,rgba(0,0,0,0.88)_32%,rgba(0,0,0,0.4)_62%,transparent_86%)]'
          : ''
      } ${className}`.trim()}
      style={{ '--c1': color } as CSSProperties}
      onPointerMove={onMove}
      onPointerLeave={onLeave}>
      <div className="absolute inset-0 [&>svg]:absolute [&>svg]:size-full [&>img]:absolute [&>img]:size-full [&>img]:object-cover">
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            loading="lazy"
          />
        ) : (
          <Art />
        )}
      </div>

      <span
        className="absolute top-4 right-4 z-[3] font-[family-name:var(--display)] text-[0.7rem] font-semibold opacity-50 sm:top-4 sm:right-4 sm:text-[0.74rem]"
        aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="pointer-events-none absolute top-4 right-12 left-4 z-[3] sm:top-4 sm:right-14 sm:left-4">
        <h3 className="m-0 font-[family-name:var(--display)] text-[0.98rem] leading-[1.2] font-bold tracking-[-0.01em] sm:text-[1.03rem] lg:text-[1.08rem]">
          {project.title}
        </h3>

        <span className="mt-1 block text-[0.72rem] opacity-70 sm:text-[0.76rem]">
          Project
        </span>
      </div>

      <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-[3] sm:right-4 sm:bottom-4 sm:left-4 [&_a]:pointer-events-auto">
        {project.description ? (
          <p className="mb-0 max-h-0 overflow-hidden text-[0.78rem] leading-[1.4] opacity-0 transition-[max-height,opacity,margin] duration-300 group-hover:mb-2.5 group-hover:max-h-[7.2em] group-hover:opacity-[0.88] group-focus-within:mb-2.5 group-focus-within:max-h-[7.2em] group-focus-within:opacity-[0.88] [@media(hover:none)]:hidden sm:text-[0.82rem]">
            {project.description}
          </p>
        ) : null}

        {project.tags.length > 0 ? (
          <ul className="mb-2.5 flex list-none flex-wrap gap-1.5 p-0 sm:mb-2.5 sm:gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <li
                className="rounded-full bg-white px-2.5 py-1 font-[family-name:var(--display)] text-[0.68rem] font-medium text-[#1b1622] sm:px-2.5 sm:py-1 sm:text-[0.72rem]"
                key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="flex items-center justify-between gap-2">
          {detailsUrl ? (
            <Link
              className="relative z-[4] inline-flex items-center gap-1 font-[family-name:var(--display)] text-[0.76rem] font-semibold text-current no-underline after:absolute after:inset-0 after:z-[1] after:rounded-[40px] after:content-[''] sm:text-[0.8rem]"
              href={detailsUrl}>
              Details
            </Link>
          ) : null}

          {project.demo ? (
            <a
              className="relative z-[4] inline-flex items-center gap-1 font-[family-name:var(--display)] text-[0.76rem] font-semibold text-current no-underline after:absolute after:inset-0 after:z-[1] after:rounded-[40px] after:content-[''] sm:text-[0.8rem]"
              href={safeUrl(project.demo)}
              target="_blank"
              rel="noopener noreferrer">
              Live
            </a>
          ) : null}

          {project.code ? (
            <a
              className="relative z-[4] rounded-full border border-current/40 px-2.5 py-1 font-[family-name:var(--display)] text-[0.68rem] font-medium text-current no-underline transition hover:bg-white/45 sm:text-[0.72rem]"
              href={safeUrl(project.code)}
              target="_blank"
              rel="noopener noreferrer">
              GitHub
            </a>
          ) : null}

          {detailsUrl ? (
            <Link
              className="ml-auto grid size-9 flex-none place-items-center rounded-full bg-white text-[#1b1622] transition-transform duration-300 group-hover:scale-[1.06] [&>svg]:size-3.5 [&>svg]:-rotate-45 [&>svg]:transition-transform [&>svg]:duration-300 group-hover:[&>svg]:rotate-0"
              href={detailsUrl}
              aria-label={`View ${project.title} details`}>
              <ArrowIcon />
            </Link>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
