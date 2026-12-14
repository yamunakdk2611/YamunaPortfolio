// import { ArrowIcon } from '@/components/ui/Icons';
// import { EmptyState } from '@/components/ui/RequestState';
// import SectionHead from '@/components/ui/SectionHead';
// import { section } from '@/features/site/config';
// import { listProjects } from '../server/repository';
// import ProjectGrid from './ProjectGrid';

// export default async function ProjectsSection() {
//   const sec = section('work');
//   const projects = await listProjects({ publishedOnly: true });

//   return (
//     <section className="section" id={sec.id}>
//       <SectionHead sec={sec} />
//       {projects.length ? (
//         <>
//           <ProjectGrid projects={projects} id="projects" />
//           <a className="btn btn-out projects-more" href="/projects">
//             View all projects <ArrowIcon />
//           </a>
//         </>
//       ) : (
//         <EmptyState>Projects will appear here as they are published.</EmptyState>
//       )}
//     </section>
//   );
// }

import Link from 'next/link';

import { ArrowIcon } from '@/components/ui/Icons';
import { EmptyState } from '@/components/ui/RequestState';
import SectionHead from '@/components/ui/SectionHead';
import { section } from '@/features/site/config';

import { listProjects } from '../server/repository';
import ProjectCard from './ProjectCard';

export default async function ProjectsSection() {
  const sec = section('work');
  const projects = await listProjects({ publishedOnly: true });

  return (
    <section className="pt-[clamp(3.5rem,7vw,6rem)] max-[639px]:pt-8" id={sec.id}>
      <SectionHead sec={sec} />

      {projects.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2" id="projects">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <Link className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--line-strong)] bg-[color-mix(in_srgb,var(--card)_60%,transparent)] px-7 py-3.5 font-[family-name:var(--display)] font-semibold text-[color:var(--text)] no-underline transition hover:border-[color:var(--g2)] [&>svg]:size-4 [&>svg]:shrink-0" href="/projects">
            View all projects <ArrowIcon />
          </Link>
        </>
      ) : (
        <EmptyState>Projects will appear here as they are published.</EmptyState>
      )}
    </section>
  );
}
