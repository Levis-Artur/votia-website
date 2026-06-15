import Image from "next/image";

export function About() {
  return (
    <section
      id="about"
      className="container-page section-spacing grid items-center gap-10 lg:grid-cols-[0.88fr_1fr]"
    >
      <div className="fade-in">
        <div className="premium-image relative aspect-[4/5] min-h-[28rem] overflow-hidden rounded-[2.25rem] shadow-lift sm:min-h-[34rem]">
          <Image
            src="/artist/evgeniia-votiakova.jpg"
            alt="Євгенія Вотякова, художниця та засновниця VOTIA"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum/18 via-transparent to-white/5" />
        </div>
        <p className="mt-4 text-center font-serif text-2xl font-medium text-plum">
          Євгенія Вотякова
        </p>
      </div>
      <div className="fade-in soft-panel p-7 sm:p-10 lg:p-12">
        <p className="eyebrow">Про мене</p>
        <h2 className="mt-4 font-serif text-4xl font-medium text-plum sm:text-5xl">
          Про мене
        </h2>
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-moss">
          Художниця та засновниця VOTIA
        </p>
        <div className="mt-6 space-y-5 text-lg leading-8 text-ink/72">
          <p>
            Євгенія Вотякова — художниця та засновниця бренду VOTIA.
          </p>
          <p>
            Я створюю авторський одяг з ручним розписом, перетворюючи звичайні речі на унікальні мистецькі роботи.
          </p>
          <p>
            Кожна футболка створюється вручну, тому не існує двох абсолютно однакових виробів.
          </p>
          <p>
            Для мене це не просто одяг — це спосіб передати емоції, красу та історії через мистецтво.
          </p>
        </div>
      </div>
    </section>
  );
}
