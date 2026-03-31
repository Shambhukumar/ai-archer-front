import Image from "next/image";

interface SecondaryArticleCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  hasBorderRight?: boolean;
}

export default function SecondaryArticleCard({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  hasBorderRight = false,
}: SecondaryArticleCardProps) {
  return (
    <article
      className={`md:col-span-3 group cursor-pointer ${
        hasBorderRight ? "border-r border-stone-100 pr-6" : ""
      }`}
    >
      <div className="relative w-full aspect-square mb-4 overflow-hidden bg-stone-200">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>
      <h4 className="font-headline text-lg font-bold leading-tight">{title}</h4>
      <p className="text-xs font-body text-stone-500 mt-2">{subtitle}</p>
    </article>
  );
}
