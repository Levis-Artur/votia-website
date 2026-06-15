const steps = [
  "Натхнення",
  "Ескіз",
  "Розпис",
  "Готова робота",
];

export function Process() {
  return (
    <section id="process" className="section-spacing relative overflow-hidden bg-[#f4eee4]/70">
      <div className="watercolor -left-20 top-8 h-80 w-80 bg-lavender/18" />
      <div className="container-page">
        <div className="fade-in max-w-2xl">
          <p className="eyebrow">Процес</p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-plum sm:text-5xl">
            Створено вручну з душею
          </h2>
        </div>
        <div className="fade-in relative mt-14 grid gap-8 lg:grid-cols-4 lg:gap-0">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-plum/22 to-transparent lg:block" />
          {steps.map((step, index) => (
            <div
              key={step}
              className="relative lg:px-4"
            >
              <div className="absolute left-7 top-8 h-full w-px bg-plum/12 lg:hidden" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-plum/14 bg-cream text-sm font-semibold text-plum shadow-soft">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="mt-6 rounded-[1.5rem] border border-white/75 bg-cream/82 p-6 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift">
                <h3 className="font-serif text-3xl font-medium text-plum">{step}</h3>
                <p className="mt-4 leading-7 text-ink/64">
                  {index === 0 && "Пошук образу, настрою та історії майбутньої речі."}
                  {index === 1 && "Лінії, композиція та баланс малюнка на тканині."}
                  {index === 2 && "Повільна ручна робота з увагою до кожної деталі."}
                  {index === 3 && "Фінальні штрихи, фіксація та готовність до носіння."}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
