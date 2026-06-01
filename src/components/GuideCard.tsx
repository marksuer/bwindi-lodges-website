import Link from 'next/link';
import FallbackImage from '@/components/FallbackImage';

interface GuideCardProps {
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  image: string;
}

export default function GuideCard({ slug, title, shortDescription, category, image }: GuideCardProps) {
  return (
    <Link
      href={`/guides/${slug}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-48 overflow-hidden bg-olive/10">
        <FallbackImage
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-forest/80 px-3 py-1 text-xs font-medium text-cream backdrop-blur-sm">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-semibold leading-tight text-forest">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-olive/70">
          {shortDescription}
        </p>
        <div className="mt-auto pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-safari transition-colors duration-200 group-hover:text-forest">
            Read Guide
            <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
