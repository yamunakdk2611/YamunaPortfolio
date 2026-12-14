import Reveal from '@/components/ui/Reveal';
import ServiceCard from '@/features/about/components/ServiceCard';
import SectionHead from '@/components/ui/SectionHead';
import { section } from '@/features/site/config';

const SERVICES = [
  {
    title: 'Frontend Engineering',
    tags: ['React', 'Next.js', 'Tailwind CSS'],
    description:
      'I transform designs and requirements into responsive, production-ready interfaces, using modern technologies and reusable components to create consistent, clean, and maintainable experiences across devices.',
    image: '/03-ui-ux-design.svg',
    imageAlt:
      'A database illustration showing structured application data connected to a web application.',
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
    title: 'System Integration ',
    tags: ['APIs', 'Integration', 'Cloud'],
    description:
      'I connect APIs, databases, third-party services, and existing systems, then configure and deploy applications for reliable, production-ready performance.',
    image: '/04-backend-api-database.svg',
    imageAlt:
      'A secure authentication interface representing login, authorization, and protected application access.',
  },
  {
    title: 'Digital Product Develop',
    tags: ['Product Development', 'UI/UX', 'Scalability'],
    description:
      'I turn ideas and requirements into functional digital products that solve real problems, focusing on usability, performance, scalability, and maintainability.',
    image: '/02-digital-product-development.svg',
    imageAlt:
      'A backend development illustration showing an API connected to application services and data.',
  },

  {
    title: 'Full Stack development',
    tags: ['MERN', 'APIs', 'Databases'],
    description:
      'I build responsive, production-ready interfaces, connect APIs with backend services, and ensure features work smoothly with clean, maintainable code.',
    image: '/01-full-stack-development.svg',
    imageAlt:
      'A modern responsive website interface displayed across desktop and mobile screens.',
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
    <section
      className="pt-[clamp(3.5rem,7vw,6rem)] max-[639px]:[&_h2]:text-[1.75rem] max-[639px]:[&_h2]:leading-[1.2] max-[639px]:[&_h2]:mt-3"
      id={sec.id}>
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
