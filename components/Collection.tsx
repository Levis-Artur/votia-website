import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function Collection() {
  return (
    <section id="collection" className="section-spacing relative overflow-hidden bg-cream/54">
      <div className="watercolor right-10 top-20 h-72 w-72 bg-sage/20" />
      <div className="container-page">
        <div className="fade-in mx-auto max-w-3xl text-center">
          <p className="eyebrow">Авторські роботи</p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-plum sm:text-5xl">
            Колекція
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink/70">
            Кожна футболка — це ручна робота, натхненна природою, культурою та жіночою енергією.
          </p>
        </div>
        <div
          className={`fade-in mt-12 grid gap-7 ${
            products.length === 1
              ? "mx-auto max-w-md"
              : "md:grid-cols-3"
          }`}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
