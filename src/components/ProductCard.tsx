import { useState } from "react";
import { Plus } from "lucide-react";

import { formatMoney, type CartItem } from "@/lib/cart";
import { RASPADO_FLAVORS, type MenuProduct } from "@/lib/menu";

interface ProductCardProps {
  product: MenuProduct;
  onAdd: (item: CartItem) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [flavor, setFlavor] = useState<string>(RASPADO_FLAVORS[0]);
  const selectedVariant = product.variants?.[variantIndex] ?? product.variants?.[0];
  const unitPrice = selectedVariant?.price ?? product.price ?? 0;
  const detail = [selectedVariant?.label, product.flavors ? flavor : undefined]
    .filter(Boolean)
    .join(" · ");

  const addProduct = () => {
    const item: CartItem = {
      key: [product.id, selectedVariant?.label, product.flavors ? flavor : undefined]
        .filter(Boolean)
        .join("-"),
      productId: product.id,
      name: product.name,
      unitPrice,
      quantity: 1,
    };
    if (detail) item.detail = detail;
    onAdd(item);
  };

  return (
    <article className="menu-card group flex h-full flex-col rounded-2xl p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h4 className="font-display text-2xl tracking-wide text-foreground sm:text-3xl">
            {product.name}
          </h4>
          {product.note ? (
            <p className="mt-1 text-sm text-muted-foreground">{product.note}</p>
          ) : null}
        </div>
        <p className="shrink-0 font-display text-2xl text-gold-bright sm:text-3xl">
          {product.variants
            ? `Desde ${formatMoney(product.variants[0]?.price ?? 0)}`
            : formatMoney(unitPrice)}
        </p>
      </div>

      {product.variants ? (
        <fieldset className="mt-5">
          <legend className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Elige tamaño
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {product.variants.map((variant, index) => (
              <button
                key={variant.label}
                type="button"
                aria-pressed={variantIndex === index}
                onClick={() => setVariantIndex(index)}
                className="choice-chip rounded-xl px-2 py-2.5 text-center text-xs font-bold sm:text-sm"
              >
                <span className="block">{variant.label}</span>
                <span className="mt-0.5 block text-gold-bright">{formatMoney(variant.price)}</span>
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {product.flavors ? (
        <fieldset className="mt-5">
          <legend className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Elige tu sabor
          </legend>
          <div className="flex flex-wrap gap-2">
            {RASPADO_FLAVORS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={flavor === item}
                onClick={() => setFlavor(item)}
                className="choice-chip rounded-full px-3 py-1.5 text-xs font-semibold"
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      <button
        type="button"
        onClick={addProduct}
        aria-label={`Agregar ${product.name} al pedido`}
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-extrabold text-primary-foreground transition duration-300 hover:-translate-y-0.5 hover:bg-primary-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0"
      >
        <Plus className="size-4" aria-hidden="true" />
        Agregar al pedido
      </button>
    </article>
  );
}


