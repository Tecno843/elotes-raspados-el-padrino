import { describe, expect, it } from "vitest";

import { buildOrderMessage, getCartCount, getCartTotal, type CartItem } from "@/lib/cart";

const items: CartItem[] = [
  {
    key: "elote-vaso-Grande",
    productId: "elote-vaso",
    name: "Elote en vaso",
    detail: "Grande",
    unitPrice: 50,
    quantity: 2,
  },
  {
    key: "raspado-Chico-Mango",
    productId: "raspado",
    name: "Raspado",
    detail: "Chico · Mango",
    unitPrice: 20,
    quantity: 1,
  },
];

describe("Pedido de El Padrino", () => {
  it("calcula el total con las cantidades elegidas", () => {
    expect(getCartTotal(items)).toBe(120);
    expect(getCartCount(items)).toBe(3);
  });

  it("incluye tamaños, sabores y total en el mensaje de WhatsApp", () => {
    const message = buildOrderMessage(items);
    expect(message).toContain("2 × Elote en vaso (Grande)");
    expect(message).toContain("1 × Raspado (Chico · Mango)");
    expect(message).toContain("Total: $120");
  });
});

