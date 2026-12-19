import Image from 'next/image';

export type ServiceCardProps = {
  title: string;
  description: string;
  tags: string[];
  lightImage: string;
  darkImage: string;
  imageAlt: string;
};

export default function ServiceCard({
  title,
  description,
  tags,
  lightImage,
  darkImage,
  imageAlt,
}: ServiceCardProps) {
  return (
    <article className="relative h-[700px] w-full max-w-[490px] overflow-hidden rounded-[20px] border border-black/10 bg-white text-[#1b1622] dark:border-white/10 dark:bg-[#16171b] dark:text-white">
      {/* Card Content */}
      <div className="relative z-10 flex flex-col items-start gap-7 p-7 max-[639px]:gap-5 max-[639px]:p-6">
        <h3 className="max-w-[40ch] font-[family-name:var(--display)] text-[37px] leading-[1.1] font-semibold tracking-tight text-current max-[639px]:text-[1.6rem] max-[639px]:leading-[1.15]">
          {title}
        </h3>

        <ul className="flex flex-wrap gap-2" aria-label="Service tags">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-black/20 px-4 py-1.5 text-sm leading-5 text-current dark:border-white/20">
              {tag}
            </li>
          ))}
        </ul>

        <p className="max-w-[40ch] text-xl leading-snug text-[#747cb8] dark:text-[#aeb8f0] max-[639px]:text-base max-[639px]:leading-relaxed">
          {description}
        </p>
      </div>

      {/* Card Images */}
      <div className="absolute inset-x-0 bottom-0 h-[440px]">
        {/* Light Mode Image */}
        <Image
          src={lightImage}
          alt={imageAlt}
          fill
          priority={false}
          sizes="(max-width: 639px) 100vw, 490px"
          className="object-cover object-top dark:hidden"
        />

        {/* Dark Mode Image */}
        <Image
          src={darkImage}
          alt={imageAlt}
          fill
          priority={false}
          sizes="(max-width: 639px) 100vw, 490px"
          className="hidden object-cover object-top dark:block"
        />
      </div>
    </article>
  );
}
