import Image from "next/image";
import { INSTAGRAM_URL } from "@/data/brand";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const mainImage =
    product.images.find((image) => image.includes("back")) ?? product.images[0];
  const previews = [
    { label: "front", src: product.images[0] },
    { label: "back", src: product.images[1] },
    { label: "detail", src: product.images[2] },
  ].filter((preview) => Boolean(preview.src));

  return (
    <article className="group overflow-hidden rounded-[1.8rem] border border-white/80 bg-cream/90 shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(67,36,93,0.2)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-milk">
        <Image
          src={mainImage}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <div className={`absolute inset-0 bg-gradient-to-br ${product.accent} opacity-20 mix-blend-soft-light`} />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/26 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-3xl font-medium text-plum">{product.name}</h3>
          <p className="shrink-0 rounded-full bg-lavender/22 px-4 py-2 text-sm font-semibold text-plum">
            {product.price}
          </p>
        </div>
        <p className="mt-4 leading-7 text-ink/64">{product.description}</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {previews.map((preview) => (
            <div
              key={preview.label}
              className="relative aspect-square overflow-hidden rounded-2xl border border-plum/10 bg-milk"
            >
              <Image
                src={preview.src}
                alt={`${product.name}: ${preview.label}`}
                fill
                sizes="96px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-cream/85 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-plum">
                {preview.label}
              </span>
            </div>
          ))}
        </div>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="button-secondary mt-6 w-full"
        >
          Замовити через Instagram
        </a>
      </div>
    </article>
  );
}
