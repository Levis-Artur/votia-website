import Image from "next/image";
import { INSTAGRAM_URL } from "@/data/brand";

const posts = [
  {
    title: "Берегиня спереду",
    src: "/products/berehynia-front.jpg",
    className: "row-span-2 aspect-[4/5]",
  },
  {
    title: "Берегиня зі спини",
    src: "/products/berehynia-back.jpg",
    className: "row-span-2 aspect-[4/5]",
  },
  {
    title: "Деталь розпису Берегиня",
    src: "/products/berehynia-detail.jpg",
    className: "aspect-[5/4]",
  },
];

export function InstagramSection() {
  return (
    <section className="container-page section-spacing relative">
      <div className="watercolor right-0 top-12 h-56 w-56 bg-rose/22" />
      <div className="fade-in flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Instagram</p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-plum sm:text-5xl">
            Більше робіт в Instagram
          </h2>
        </div>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="button-primary"
        >
          Перейти в Instagram
        </a>
      </div>
      <div className="fade-in mt-10 grid auto-rows-[10rem] grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {posts.map((post) => (
          <a
            key={post.title}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className={`group premium-image relative min-h-0 ${post.className} lg:col-span-2`}
            aria-label={`Відкрити Instagram: ${post.title}`}
          >
            <Image
              src={post.src}
              alt={post.title}
              fill
              sizes="(min-width: 1024px) 33vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/28 via-transparent to-transparent opacity-70 transition duration-500 group-hover:opacity-95" />
          </a>
        ))}
      </div>
    </section>
  );
}
