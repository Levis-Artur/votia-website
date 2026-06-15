import Image from "next/image";
import { INSTAGRAM_URL } from "@/data/brand";

export function CTA() {
  return (
    <section id="contacts" className="container-page pb-16 sm:pb-20 lg:pb-24">
      <div className="fade-in soft-panel relative grid overflow-hidden lg:grid-cols-[1fr_0.8fr]">
        <div className="watercolor left-10 top-8 h-56 w-56 bg-lavender/24" />
        <div className="relative z-10 p-8 sm:p-12 lg:p-16">
          <p className="eyebrow">Контакти</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl font-medium leading-tight text-plum sm:text-5xl">
            Хочеш замовити або задати питання?
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-8 text-ink/70">
            Напиши мені — з радістю відповім і допоможу обрати річ, яка звучить саме тобі.
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="button-primary mt-8"
          >
            Написати в Instagram
          </a>
        </div>
        <div className="relative min-h-[24rem] lg:min-h-full">
          <Image
            src="/products/berehynia-detail.jpg"
            alt="Деталь ручного розпису футболки Берегиня"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-transparent to-transparent lg:bg-gradient-to-r" />
        </div>
      </div>
    </section>
  );
}
