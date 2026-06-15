import { brand, INSTAGRAM_URL, navigation } from "@/data/brand";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-cream/85 backdrop-blur-xl">
      <div className="bg-plum px-4 py-2 text-center text-xs font-medium text-cream sm:text-sm">
        {brand.announcement}
      </div>
      <div className="container-page flex min-h-20 items-center justify-between gap-5 py-4">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink/75 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-plum"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="button-primary hidden sm:inline-flex"
        >
          Замовити
        </a>
      </div>
      <nav className="container-page flex gap-4 overflow-x-auto pb-4 text-sm font-medium text-ink/70 lg:hidden">
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 rounded-full bg-white/60 px-4 py-2 transition hover:bg-lavender/30 hover:text-plum"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
