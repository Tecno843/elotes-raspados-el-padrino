import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Clock3,
  Flame,
  Instagram,
  MapPin,
  Phone,
  Sparkles,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import dorilocosImage from "@/assets/dorilocos.webp.asset.json";
import eloteImage from "@/assets/elote-vaso.webp.asset.json";
import logoImage from "@/assets/logo-el-padrino.png.asset.json";
import raspadoImage from "@/assets/raspado.webp.asset.json";
import tostieloteImage from "@/assets/tostielote.webp.asset.json";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildProductUrl, buildWhatsAppUrl, getCartCount, type CartItem } from "@/lib/cart";
import { loadCart, saveCart } from "@/lib/cart-storage";
import { BUSINESS, MENU_CATEGORIES } from "@/lib/menu";

const PAGE_TITLE = "Elotes y Raspados El Padrino | La Ruana, Michoacán";
const PAGE_DESCRIPTION =
  "Elotes, raspados y botanas en La Ruana, Michoacán. Pedidos a domicilio por WhatsApp al 453-136-7396. Frente al Centro de Salud. Martes a domingo de 1:00 p.m. a 9:30 p.m.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_MX" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const featured = [
  {
    name: "Tostielote",
    detail: "Sabritas al gusto",
    price: "$65",
    image: tostieloteImage.url,
    alt: "Tostielote con botana, maíz, crema, queso y chile",
  },
  {
    name: "Marucha elote",
    detail: "Un antojo de los grandes",
    price: "$100",
    image: eloteImage.url,
    alt: "Elote preparado con maíz, crema, queso y chile",
  },
  {
    name: "Volcán",
    detail: "Sabor que se desborda",
    price: "$100",
    image: dorilocosImage.url,
    alt: "Botana mexicana con maíz, crema, salsa y chile",
  },
  {
    name: "Raspados",
    detail: "Elige tamaño y sabor",
    price: "Desde $20",
    image: raspadoImage.url,
    alt: "Raspado de colores con hielo, fruta y chamoy",
  },
];

const questionUrl = buildWhatsAppUrl("¡Hola, El Padrino! Quiero información sobre el menú.");
const orderNowUrl = buildWhatsAppUrl("¡Hola, El Padrino! Quiero hacer un pedido a domicilio.");

function Index() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartReady, setCartReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    setCart(loadCart());
    setCartReady(true);
  }, []);

  useEffect(() => {
    if (cartReady) saveCart(cart);
  }, [cart, cartReady]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const addToCart = (item: CartItem) => {
    setCart((current) => {
      const existing = current.find((cartItem) => cartItem.key === item.key);
      if (existing) {
        return current.map((cartItem) =>
          cartItem.key === item.key ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
        );
      }
      return [...current, item];
    });
    toast.success(`${item.name} agregado al pedido`, {
      description: item.detail || "Puedes ajustar la cantidad en Mi pedido.",
    });
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity < 1) return;
    setCart((current) => current.map((item) => (item.key === key ? { ...item, quantity } : item)));
  };

  const removeItem = (key: string) => {
    setCart((current) => current.filter((item) => item.key !== key));
  };

  return (
    <div className="site-shell min-h-screen bg-background text-foreground">
      {cartReady ? <span data-testid="app-ready" className="sr-only">Pedido listo</span> : null}
      <header className="header-shell fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex min-w-0 items-center gap-2.5" aria-label="Ir al inicio">
            <img
              src={logoImage.url}
              alt="Logo de Elotes y Raspados El Padrino"
              className="size-11 shrink-0 rounded-full border border-gold object-cover"
              width="44"
              height="44"
            />
            <span className="min-w-0 leading-none">
              <span className="block truncate font-display text-xl tracking-[0.08em] text-gold-bright sm:text-2xl">
                EL PADRINO
              </span>
              <span className="mt-1 block truncate text-[8px] font-extrabold tracking-[0.17em] text-muted-foreground sm:text-[9px]">
                ELOTES Y RASPADOS
              </span>
            </span>
          </a>
          <nav
            className="flex shrink-0 items-center gap-1.5 sm:gap-2"
            aria-label="Navegación principal"
          >
            <a
              href="#menu"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold text-foreground transition hover:bg-accent hover:text-gold-bright sm:px-4 sm:text-sm"
            >
              <UtensilsCrossed className="size-4 sm:hidden" aria-hidden="true" />
              Menú
            </a>
            <a
              href="#ubicacion"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold text-foreground transition hover:bg-accent hover:text-gold-bright sm:px-4 sm:text-sm"
              aria-label="Ver ubicación"
            >
              <MapPin className="size-4" aria-hidden="true" />
              <span className="hidden md:inline">Ubicación</span>
            </a>
            <a
              href={orderNowUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-3 text-xs font-black text-primary-foreground transition hover:bg-primary-glow sm:px-5 sm:text-sm"
            >
              <WhatsAppIcon className="size-4" />
              <span>Pedir</span>
              <span className="hidden lg:inline">por WhatsApp</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section
          id="inicio"
          className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
        >
          <span
            className="floating-emoji left-[3%] top-32 text-3xl opacity-45 sm:text-5xl"
            aria-hidden="true"
          >
            🌽
          </span>
          <span
            className="floating-emoji right-[3%] top-44 text-2xl opacity-40 [animation-delay:1s] sm:text-4xl"
            aria-hidden="true"
          >
            🌶️
          </span>
          <span className="sparkle left-[14%] top-[20%]" aria-hidden="true" />
          <span
            className="sparkle right-[16%] top-[30%] [animation-delay:0.8s]"
            aria-hidden="true"
          />
          <span
            className="sparkle left-[45%] top-[12%] [animation-delay:1.4s]"
            aria-hidden="true"
          />

          <div className="section-shell relative z-10 grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div className="text-center lg:text-left">
              <div className="hero-enter flex justify-center lg:justify-start">
                <div className="hero-logo logo-ring size-32 rounded-full sm:size-36 lg:size-40">
                  <img
                    src={logoImage.url}
                    alt="Elotes y Raspados El Padrino"
                    className="size-full rounded-full object-cover"
                    width="160"
                    height="160"
                    fetchPriority="high"
                  />
                </div>
              </div>

              <div className="hero-enter hero-delay-1 mt-7 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-gold-bright sm:text-xs">
                <Flame className="size-4 text-chile-bright" aria-hidden="true" />
                Sabor con actitud de Padrino
              </div>

              <h1 className="hero-enter hero-delay-2 mt-5 font-display text-[3.5rem] leading-[0.88] tracking-[0.015em] sm:text-7xl lg:text-[5.6rem]">
                <span className="block text-foreground">ELOTES Y RASPADOS</span>
                <span className="text-gold-gradient mt-1 block">EL PADRINO</span>
              </h1>

              <p className="hero-enter hero-delay-3 mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
                Tu antojo no negocia: pide tus elotes, raspados y botanas favoritos, bien preparados
                y hasta tu puerta.
              </p>

              <div className="hero-enter hero-delay-3 mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                <span className="rounded-full border border-gold/20 bg-card/70 px-3 py-2 text-[11px] font-bold text-gold-pale sm:text-xs">
                  Pedidos a domicilio
                </span>
                <span className="rounded-full border border-gold/20 bg-card/70 px-3 py-2 text-[11px] font-bold text-gold-pale sm:text-xs">
                  Frente al Centro de Salud
                </span>
                <span className="rounded-full border border-gold/20 bg-card/70 px-3 py-2 text-[11px] font-bold text-gold-pale sm:text-xs">
                  Mar–Dom · 1:00–9:30 p.m.
                </span>
              </div>

              <div className="hero-enter hero-delay-4 mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <a
                  href={orderNowUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-black text-primary-foreground shadow-gold transition duration-300 hover:-translate-y-1 hover:bg-primary-glow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <WhatsAppIcon className="size-5" />
                  Pedir por WhatsApp
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#menu"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-gold/40 bg-card/60 px-6 py-4 text-sm font-black text-gold-bright transition duration-300 hover:-translate-y-1 hover:border-gold hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  Ver menú
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
              </div>

              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-enter hero-delay-5 mt-5 inline-flex items-center gap-2 text-xs font-bold text-muted-foreground transition hover:text-gold-bright"
              >
                <Instagram className="size-4 text-chile-bright" aria-hidden="true" />
                {BUSINESS.instagramHandle}
              </a>
            </div>

            <div className="hero-enter hero-delay-3 relative mx-auto w-full max-w-[29rem] lg:max-w-none">
              <div className="hero-photo-frame aspect-[4/5] overflow-hidden rounded-[2rem]">
                <img
                  src={eloteImage.url}
                  alt="Elote en vaso con crema, queso rallado y chile rojo"
                  className="size-full object-cover"
                  width="1152"
                  height="1440"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="absolute -left-2 bottom-5 z-10 rounded-2xl border border-gold/40 bg-background/90 px-4 py-3 shadow-gold backdrop-blur-md sm:-left-6 sm:px-5">
                <div
                  className="flex items-center gap-1 text-gold-bright"
                  aria-label="Un favorito de la casa"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="size-3 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1.5 font-display text-2xl tracking-wide text-foreground">
                  ELOTE EN VASO
                </p>
                <p className="text-xs font-bold text-gold-bright">Desde $30</p>
              </div>
              <span
                className="floating-emoji -right-2 -top-7 text-4xl [animation-delay:0.5s] sm:-right-6 sm:text-5xl"
                aria-hidden="true"
              >
                🍋
              </span>
            </div>
          </div>
        </section>

        <div className="marquee" aria-label="Elotes, raspados, botanas y pedidos a domicilio">
          <div className="marquee-track font-display text-xl tracking-[0.13em] sm:text-2xl">
            {[0, 1].map((group) => (
              <div
                className="marquee-group"
                key={group}
                aria-hidden={group === 1 ? "true" : undefined}
              >
                <span>ELOTES</span>
                <span>✦</span>
                <span>RASPADOS</span>
                <span>✦</span>
                <span>BOTANAS</span>
                <span>✦</span>
                <span>PEDIDOS A DOMICILIO</span>
                <span>✦</span>
                <span>ELOTES</span>
                <span>✦</span>
                <span>RASPADOS</span>
                <span>✦</span>
                <span>BOTANAS</span>
                <span>✦</span>
                <span>PEDIDOS A DOMICILIO</span>
                <span>✦</span>
              </div>
            ))}
          </div>
        </div>

        <section className="py-20 sm:py-28" aria-labelledby="destacados-title">
          <div className="section-shell">
            <div
              data-reveal
              className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.28em] text-chile-bright">
                  <Sparkles className="size-4" aria-hidden="true" />
                  Los que mandan
                </p>
                <h2
                  id="destacados-title"
                  className="mt-3 font-display text-5xl leading-none sm:text-6xl"
                >
                  <span className="text-foreground">ANTOJOS </span>
                  <span className="text-gold-gradient">DESTACADOS</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-right">
                Cuatro razones para no pensarlo dos veces. Elige tu favorito y pídelo directo.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
              {featured.map((item, index) => (
                <article
                  key={item.name}
                  data-reveal
                  style={{ transitionDelay: `${(index % 2) * 90}ms` }}
                  className="featured-card group"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="absolute inset-0 size-full object-cover"
                    width="1152"
                    height="1440"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7">
                    <div className="mb-3 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-muted-foreground">{item.detail}</p>
                        <h3 className="mt-1 font-display text-4xl tracking-wide text-foreground sm:text-5xl">
                          {item.name}
                        </h3>
                      </div>
                      <p className="shrink-0 font-display text-3xl text-gold-bright sm:text-4xl">
                        {item.price}
                      </p>
                    </div>
                    <a
                      href={buildProductUrl(item.name, item.price)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-black text-primary-foreground transition group-hover:bg-primary-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      aria-label={`Pedir ${item.name} por WhatsApp`}
                    >
                      <WhatsAppIcon className="size-4" />
                      Pedir ahora
                      <ArrowRight
                        className="ml-auto size-4 transition group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="menu"
          className="scroll-mt-24 border-y border-gold/15 bg-card/25 py-20 sm:py-28"
          aria-labelledby="menu-title"
        >
          <div className="section-shell">
            <div data-reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-chile-bright">
                Pide sin pena
              </p>
              <h2 id="menu-title" className="mt-3 font-display text-6xl leading-none sm:text-7xl">
                <span className="text-gold-gradient">EL MENÚ</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Escoge tamaño y sabor donde aplique, agrega todo a tu pedido y nosotros lo recibimos
                por WhatsApp.
              </p>
            </div>

            <div className="mt-12 space-y-16 sm:mt-16">
              {MENU_CATEGORIES.map((category, categoryIndex) => (
                <section
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-28"
                  aria-labelledby={`${category.id}-title`}
                >
                  <div
                    data-reveal
                    className="mb-6 flex items-end gap-4 border-b border-gold/20 pb-4"
                  >
                    <span className="font-display text-5xl leading-none text-chile/70 sm:text-6xl">
                      0{categoryIndex + 1}
                    </span>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.24em] text-gold sm:text-xs">
                        {category.eyebrow}
                      </p>
                      <h3
                        id={`${category.id}-title`}
                        className="mt-1 font-display text-4xl tracking-wide text-foreground sm:text-5xl"
                      >
                        {category.name}
                      </h3>
                    </div>
                  </div>
                  <div
                    className={`grid gap-4 ${category.products.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-3xl"}`}
                  >
                    {category.products.map((product, productIndex) => (
                      <div
                        key={product.id}
                        data-reveal
                        style={{ transitionDelay: `${(productIndex % 2) * 70}ms` }}
                        className="h-full"
                      >
                        <ProductCard product={product} onAdd={addToCart} />
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section
          id="ubicacion"
          className="scroll-mt-20 py-20 sm:py-28"
          aria-labelledby="ubicacion-title"
        >
          <div className="section-shell">
            <div
              data-reveal
              className="location-panel rounded-[2rem] p-6 shadow-gold sm:p-10 lg:p-12"
            >
              <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_0.75fr]">
                <div>
                  <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.28em] text-chile-bright">
                    <MapPin className="size-4" aria-hidden="true" />
                    Aquí nos vemos
                  </p>
                  <h2
                    id="ubicacion-title"
                    className="mt-3 font-display text-5xl leading-[0.95] sm:text-6xl"
                  >
                    <span className="block text-foreground">TU ANTOJO TIENE</span>
                    <span className="text-gold-gradient">UNA PARADA EN LA RUANA</span>
                  </h2>
                  <div className="mt-7 space-y-5">
                    <div className="flex gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold-bright">
                        <MapPin className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-foreground">Ubicación</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {BUSINESS.location}
                          <br />({BUSINESS.municipality}).
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold-bright">
                        <Clock3 className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-foreground">Horario</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{BUSINESS.schedule}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold-bright">
                        <WhatsAppIcon className="size-5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-foreground">
                          Pedidos a domicilio
                        </h3>
                        <a
                          href={BUSINESS.whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 block text-sm font-bold text-gold-bright hover:underline"
                        >
                          {BUSINESS.whatsappDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-black text-primary-foreground transition hover:-translate-y-1 hover:bg-primary-glow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <MapPin className="size-4" aria-hidden="true" />
                    Cómo llegar
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-full border border-gold/20 bg-background/45">
                  <div className="absolute inset-8 rounded-full border border-dashed border-gold/30" />
                  <div className="absolute inset-20 rounded-full border border-gold/15" />
                  <span className="absolute left-[18%] top-[24%] h-px w-1/2 rotate-[25deg] bg-gold/25" />
                  <span className="absolute bottom-[25%] right-[12%] h-px w-2/3 -rotate-[35deg] bg-gold/20" />
                  <div className="logo-ring grid size-32 place-items-center rounded-full bg-chile text-foreground shadow-gold sm:size-40">
                    <MapPin className="size-14 sm:size-16" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <p className="absolute bottom-[10%] rounded-full bg-background px-4 py-2 font-display text-xl tracking-wider text-gold-bright">
                    LA RUANA, MICHOACÁN
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gold/20 bg-card/45 pb-28 pt-12 sm:pb-24">
        <div className="section-shell">
          <div className="grid gap-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-center gap-3 sm:justify-start">
                <img
                  src={logoImage.url}
                  alt="Logo de El Padrino"
                  className="size-16 rounded-full border border-gold object-cover"
                  width="64"
                  height="64"
                  loading="lazy"
                />
                <div>
                  <p className="font-display text-2xl tracking-wider text-gold-bright">
                    EL PADRINO
                  </p>
                  <p className="text-[9px] font-bold tracking-[0.2em] text-muted-foreground">
                    ELOTES Y RASPADOS
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                El sabor que manda en La Ruana.
              </p>
            </div>
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gold">Contacto</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <a
                  href={BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 hover:text-gold-bright sm:justify-start"
                >
                  <WhatsAppIcon className="size-4" /> {BUSINESS.whatsappDisplay}
                </a>
                <a
                  href="tel:+524531595384"
                  className="flex items-center justify-center gap-2 hover:text-gold-bright sm:justify-start"
                >
                  <Phone className="size-4" aria-hidden="true" /> {BUSINESS.alternatePhone}
                </a>
              </div>
            </div>
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gold">Síguenos</h2>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-start gap-2 text-left text-sm leading-relaxed text-muted-foreground hover:text-gold-bright"
              >
                <Instagram className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span className="break-all">{BUSINESS.instagramHandle}</span>
              </a>
            </div>
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gold">Horario</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Martes a domingo
                <br />
                1:00 p.m. a 9:30 p.m.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Frente al Centro de Salud
                <br />
                La Ruana, Michoacán
              </p>
            </div>
          </div>
          <div className="mt-10 border-t border-gold/15 pt-6 text-center text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Elotes y Raspados El Padrino.</p>
          </div>
        </div>
      </footer>

      <a
        href={questionUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Preguntar por WhatsApp"
        className="whatsapp-floating whatsapp-pulse fixed left-4 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground transition hover:-translate-y-1 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:left-6"
      >
        <WhatsAppIcon className="size-7" />
      </a>

      <CartDrawer
        items={cart}
        open={cartOpen}
        onOpenChange={setCartOpen}
        onQuantityChange={updateQuantity}
        onRemove={removeItem}
      />

      {getCartCount(cart) > 0 && !cartOpen ? (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="sr-only"
          aria-label="Revisar pedido"
        >
          Revisar pedido
        </button>
      ) : null}

      <a href="#inicio" className="sr-only focus:not-sr-only">
        Volver al inicio
      </a>
      <span className="sr-only" aria-live="polite">
        {getCartCount(cart)} productos en el pedido
      </span>
    </div>
  );
}


