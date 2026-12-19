import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  buildOrderUrl,
  buildWhatsAppUrl,
  formatMoney,
  getCartCount,
  getCartTotal,
  type CartItem,
} from "@/lib/cart";

interface CartDrawerProps {
  items: CartItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onQuantityChange: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
}

export function CartDrawer({
  items,
  open,
  onOpenChange,
  onQuantityChange,
  onRemove,
}: CartDrawerProps) {
  const count = getCartCount(items);
  const total = getCartTotal(items);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="cart-floating fixed bottom-5 right-4 z-40 inline-flex min-h-14 items-center gap-2 rounded-full bg-primary px-4 py-3 font-extrabold text-primary-foreground shadow-gold transition duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:right-6 sm:px-5"
          aria-label={`Abrir mi pedido, ${count} ${count === 1 ? "producto" : "productos"}`}
        >
          <span className="relative">
            <ShoppingBag className="size-6" aria-hidden="true" />
            {count > 0 ? (
              <span className="absolute -right-3 -top-3 grid size-5 min-w-5 place-items-center rounded-full bg-chile px-1 text-[10px] font-black text-foreground">
                {count}
              </span>
            ) : null}
          </span>
          <span className="hidden xs:inline sm:inline">Mi pedido</span>
          {count > 0 ? <span className="text-sm">{formatMoney(total)}</span> : null}
        </button>
      </DialogTrigger>
      <DialogContent className="cart-panel flex max-h-[88vh] w-[calc(100%-2rem)] max-w-lg flex-col gap-0 overflow-hidden rounded-3xl border-gold/30 bg-card p-0 text-card-foreground shadow-gold sm:w-full">
        <DialogHeader className="border-b border-gold/20 p-6 pr-12 text-left">
          <p className="mb-1 text-xs font-black uppercase tracking-[0.25em] text-gold">Tu antojo</p>
          <DialogTitle className="font-display text-4xl tracking-wide text-foreground">
            Mi pedido
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Revisa cantidades y envíalo directo por WhatsApp.
          </DialogDescription>
        </DialogHeader>

        {items.length === 0 ? (
          <div className="grid place-items-center px-6 py-12 text-center">
            <span className="mb-4 grid size-16 place-items-center rounded-full bg-secondary text-gold">
              <ShoppingBag className="size-7" aria-hidden="true" />
            </span>
            <h3 className="font-display text-3xl text-foreground">Tu pedido está vacío</h3>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              Agrega tus elotes, raspados o botanas favoritos del menú.
            </p>
            <DialogClose asChild>
              <a
                href="#menu"
                className="mt-6 rounded-xl bg-primary px-6 py-3 text-sm font-extrabold text-primary-foreground"
              >
                Explorar el menú
              </a>
            </DialogClose>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 sm:p-6">
              {items.map((item) => (
                <article
                  key={item.key}
                  className="rounded-2xl border border-gold/15 bg-secondary/60 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-bold text-foreground">{item.name}</h3>
                      {item.detail ? (
                        <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
                      ) : null}
                      <p className="mt-2 text-sm font-extrabold text-gold-bright">
                        {formatMoney(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.key)}
                      className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-chile/15 hover:text-chile-bright focus-visible:outline-2 focus-visible:outline-ring"
                      aria-label={`Quitar ${item.name}`}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-3 flex w-fit items-center rounded-full border border-gold/20 bg-background/60">
                    <button
                      type="button"
                      className="grid size-9 place-items-center rounded-full text-foreground disabled:opacity-30"
                      onClick={() => onQuantityChange(item.key, item.quantity - 1)}
                      disabled={item.quantity === 1}
                      aria-label={`Reducir cantidad de ${item.name}`}
                    >
                      <Minus className="size-4" aria-hidden="true" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-black" aria-live="polite">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="grid size-9 place-items-center rounded-full text-foreground"
                      onClick={() => onQuantityChange(item.key, item.quantity + 1)}
                      aria-label={`Aumentar cantidad de ${item.name}`}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <div className="border-t border-gold/20 bg-background/50 p-5 sm:p-6">
              <div className="mb-4 flex items-end justify-between">
                <span className="text-sm font-bold text-muted-foreground">Total del pedido</span>
                <span className="font-display text-4xl text-gold-bright">{formatMoney(total)}</span>
              </div>
              <a
                href={buildOrderUrl(items)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3.5 text-sm font-black text-whatsapp-foreground transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <WhatsAppIcon className="size-5" />
                Enviar pedido por WhatsApp
              </a>
              <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
                Se abrirá WhatsApp con tu pedido listo para enviar.
              </p>
              <a
                href={buildWhatsAppUrl("¡Hola, El Padrino! Tengo una pregunta sobre el menú.")}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block text-center text-xs font-bold text-gold underline decoration-gold/40 underline-offset-4"
              >
                Solo quiero hacer una pregunta
              </a>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}


