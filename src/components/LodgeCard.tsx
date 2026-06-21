import Link from 'next/link';
import type { Lodge } from '@/data/lodges';
import FallbackImage from '@/components/FallbackImage';

const budgetBadgeStyle: Record<Lodge['budget'], string> = {
  Luxury: 'bg-sand/90 text-forest',
  'Mid-range': 'bg-soft-olive/90 text-cream',
  Budget: 'bg-olive/80 text-cream',
};

export default function LodgeCard({ lodge, overrideImage }: { lodge: Lodge; overrideImage?: string }) {
  const imageSrc = overrideImage || lodge.image;
  return (
    <Link
      href={`/lodges/${lodge.slug}`}
      className="group flex flex-col rounded-xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-56 overflow-hidden rounded-t-xl bg-olive">
        <FallbackImage
          src={imageSrc}
          alt={lodge.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-forest/20 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-forest/80 px-3 py-1 text-sm font-medium text-cream backdrop-blur-sm">
          {lodge.sector}
        </span>
        <span
          className={`absolute right-3 top-3 rounded-full px-3 py-1 text-sm font-medium backdrop-blur-sm ${budgetBadgeStyle[lodge.budget]}`}
        >
          {lodge.budget}
        </span>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-serif text-xl font-semibold leading-tight text-cream drop-shadow-md">
            {lodge.name}
          </h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col rounded-b-xl bg-white p-5">
        <p className="line-clamp-2 text-sm leading-relaxed text-dark/70">
          {lodge.shortDescription}
        </p>
        <p className="mt-3 text-sm font-medium text-safari">{lodge.priceRange}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {lodge.amenities.slice(0, 4).map((amenity) => (
            <span key={amenity} className="rounded bg-cream px-2 py-1 text-xs text-dark/60">
              {amenity}
            </span>
          ))}
          {lodge.amenities.length > 4 && (
            <span className="rounded bg-cream px-2 py-1 text-xs text-dark/40">
              +{lodge.amenities.length - 4}
            </span>
          )}
        </div>
        <div className="mt-auto pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-safari transition-colors duration-200 group-hover:text-forest">
            View Lodge
            <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
