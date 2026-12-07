import Link from "next/link";
import Image from "next/image";
import type { Area } from "@/data/areas";
import { cn } from "@/lib/utils";

/** Compact area card used on the /areas index. */
export function AreaCard({ area, className }: { area: Area; className?: string }) {
  return (
    <Link
      href={`/areas/${area.slug}`}
      className={cn(
        "group relative block h-56 overflow-hidden rounded-2xl shadow-card transition hover:-translate-y-1",
        className,
      )}
    >
      <Image
        src={area.image.src}
        alt=""
        fill
        sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/5" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="text-lg font-bold text-white sm:text-xl">{area.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/90">{area.shortBlurb}</p>
      </div>
    </Link>
  );
}
