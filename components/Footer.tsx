import { brand, navigation } from "@/data/brand";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/70 bg-plum text-cream">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="[&_span]:text-cream">
            <Logo compact />
          </div>
          <p className="mt-5 max-w-sm leading-7 text-cream/75">
            Авторський одяг з ручним розписом від Євгенії Вотякової.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-lavender">
            Меню
          </h3>
          <nav className="mt-5 grid gap-3 text-cream/76">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-lavender">
            Контакти
          </h3>
          <div className="mt-5 grid gap-3 text-cream/76">
            <p>Instagram: {brand.instagramHandle}</p>
            <p>Email: {brand.email}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
