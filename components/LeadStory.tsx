import Image from "next/image";

interface LeadStoryProps {
  imageSrc: string;
  imageAlt: string;
  badge: string;
  title: string;
  excerpt: string;
  author: string;
  readTime: string;
}

export default function LeadStory({
  imageSrc,
  imageAlt,
  badge,
  title,
  excerpt,
  author,
  readTime,
}: LeadStoryProps) {
  return (
    <article className="md:col-span-8 group cursor-pointer">
      <div className="aspect-video mb-4 overflow-hidden bg-stone-200 relative">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
          sizes="(max-width: 768px) 100vw, 66vw"
          priority
        />
        <div className="absolute top-4 left-4">
          <span className="bg-secondary text-white px-3 py-1 text-[10px] font-label uppercase tracking-[0.2em] font-bold">
            {badge}
          </span>
        </div>
      </div>
      <h2 className="font-headline text-4xl font-extrabold leading-tight mb-3 group-hover:underline underline-offset-4 decoration-1">
        {title}
      </h2>
      <p className="font-body text-sm text-on-surface-variant leading-relaxed mb-4">
        {excerpt}
      </p>
      <div className="flex items-center gap-4 text-[10px] font-label uppercase tracking-widest text-stone-500">
        <span>By {author}</span>
        <span>•</span>
        <span>{readTime} Min Read</span>
      </div>
    </article>
  );
}
