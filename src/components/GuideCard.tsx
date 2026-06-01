import Link from 'next/link';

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
        {image ? (
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <svg className="h-12 w-12 text-olive/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
        )}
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
