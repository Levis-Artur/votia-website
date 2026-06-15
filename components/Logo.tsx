import { brand } from "@/data/brand";

type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <a href="#home" className="inline-flex flex-col leading-none" aria-label="VOTIA">
      <span className="font-serif text-3xl font-medium tracking-[0.16em] text-plum sm:text-4xl">
        {brand.name}
      </span>
      {!compact && (
        <span className="mt-1 text-[0.63rem] font-semibold tracking-[0.42em] text-moss">
          {brand.tagline}
        </span>
      )}
    </a>
  );
}
