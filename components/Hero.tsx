import Image from "next/image";

export function Hero() {
  return (
    <section
      id="home"
      className="container-page relative grid min-h-[calc(100svh-9rem)] items-center gap-12 overflow-hidden py-14 sm:py-18 lg:grid-cols-[0.95fr_1.05fr] lg:py-20"
    >
      <div className="watercolor -left-24 top-20 h-72 w-72 bg-lavender/30" />
      <div className="watercolor left-1/3 bottom-10 h-56 w-56 bg-rose/28" />
      <div className="fade-in relative z-10 max-w-2xl">
        <p className="eyebrow">WEARABLE ART</p>
        <h1 className="mt-6 font-serif text-6xl font-medium leading-[0.93] text-plum sm:text-7xl lg:text-8xl">
          Мистецтво,
          <br />
          яке можна носити
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-8 text-ink/72 sm:text-xl">
          Авторський одяг з ручним розписом від Євгенії Вотякової.
          Кожна річ створюється вручну та існує в обмеженій кількості.
        </p>
        <a href="#collection" className="button-primary mt-10">
          Переглянути колекцію
        </a>
      </div>
      <div className="fade-in relative z-10">
        <div className="absolute -right-10 -top-8 h-44 w-44 rounded-full border border-plum/10" />
        <div className="premium-image relative aspect-[4/5] min-h-[31rem] lg:min-h-[42rem]">
          <Image
            src="/products/berehynia-back.jpg"
            alt="Футболка Берегиня з ручним розписом на спині"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum/18 via-transparent to-white/10" />
        </div>
      </div>
    </section>
  );
}
