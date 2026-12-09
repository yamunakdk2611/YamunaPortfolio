import Reveal from '@/components/ui/Reveal';
import ServiceCard from '@/features/about/components/ServiceCard';
import SectionHead from '@/components/ui/SectionHead';
import { section } from '@/features/site/config';

const SERVICES = [
  {
    title: 'Frontend development',
    tags: ['React', 'Next.js', 'Tailwind CSS'],
    description:
      'I build modern, responsive, and interactive web interfaces using React, Next.js, Tailwind CSS, and reusable components. I focus on clean UI, responsive layouts, accessibility, and maintainable frontend architecture.',
    image: '/service.png',
    imageAlt:
      'A modern responsive website interface displayed across desktop and mobile screens.',
  },
  {
    title: 'Backend development',
    tags: ['Node.js', 'Laravel', 'REST API'],
    description:
      'I develop reliable backend systems with Node.js and Laravel, building REST APIs, authentication, validation, business logic, and database integrations for scalable web applications.',
    image: '/servicess.png',
    imageAlt:
      'A backend development illustration showing an API connected to application services and data.',
  },
  // {
  //   title: 'API development & integration',
  //   tags: ['REST API', 'API Integration'],
  //   description:
  //     'I create and integrate REST APIs with structured responses, authentication, validation, CRUD operations, and error handling to connect frontend applications with backend services.',
  //   image: '/service-illustration.svg',
  //   imageAlt:
  //     'An API integration illustration showing communication between a web application and backend services.',
  // },
  {
    title: 'Authentication & authorization',
    tags: ['Authentication', 'Role-based Access'],
    description:
      'I implement secure authentication and authorization flows including login, protected routes, session management, role-based access, and authenticated API communication.',
    image: '/serviceee.jpeg',
    imageAlt:
      'A secure authentication interface representing login, authorization, and protected application access.',
  },
  {
    title: 'Database integration',
    tags: ['MySQL', 'MongoDB', 'Data Management'],
    description:
      'I design and integrate application databases with backend services, working with data models, relationships, queries, and structured data management for reliable applications.',
    image: '/service-illustration.svg',
    imageAlt:
      'A database illustration showing structured application data connected to a web application.',
  },
];

// export default function ServicesSection() {
//   const sec = section('services');
//   const singleService = SERVICES.length === 1;

//   return (
//     <section className="pt-[clamp(3.5rem,7vw,6rem)]" id={sec.id}>
//       <SectionHead sec={sec} />
//       <Reveal className="grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {SERVICES.map((service) => (
//           <div
//             key={service.title}
//             className={singleService ? 'md:col-span-2 lg:col-span-3' : undefined}>
//             <ServiceCard {...service} />
//           </div>
//         ))}
//       </Reveal>
//     </section>
//   );
// }
export default function ServicesSection() {
  const sec = section('services');

  return (
    <section className="pt-[clamp(3.5rem,7vw,6rem)]" id={sec.id}>
      <SectionHead sec={sec} />
      <Reveal className="mx-auto grid w-full grid-cols-1 justify-items-center gap-x-0 gap-y-10 px-2 sm:px-4 md:grid-cols-2 md:gap-x-1 md:gap-y-12 lg:gap-x-4">
        {SERVICES.map((service) => (
          <div key={service.title} className="w-full min-w-0">
            <ServiceCard {...service} />
          </div>
        ))}
      </Reveal>
    </section>
  );
}
