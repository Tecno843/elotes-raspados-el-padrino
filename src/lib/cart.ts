import { BUSINESS } from "./menu";

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  detail?: string;
}

export function formatMoney(amount: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCartTotal(items: CartItem[]) {
  return items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
}

export function getCartCount(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function buildWhatsAppUrl(message: string) {
  return `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(items: CartItem[]) {
  const lines = items.map((item) => {
    const detail = item.detail ? ` (${item.detail})` : "";
    return `• ${item.quantity} × ${item.name}${detail} — ${formatMoney(item.unitPrice * item.quantity)}`;
  });

  return [
    "¡Hola, El Padrino! Quiero hacer este pedido:",
    "",
    ...lines,
    "",
    `Total: ${formatMoney(getCartTotal(items))}`,
    "",
    "¿Me confirman disponibilidad y tiempo de entrega, por favor?",
  ].join("\n");
}

export function buildOrderUrl(items: CartItem[]) {
  return buildWhatsAppUrl(buildOrderMessage(items));
}

export function buildProductUrl(name: string, priceLabel: string) {
  return buildWhatsAppUrl(
    `¡Hola, El Padrino! Quiero pedir: ${name} — ${priceLabel}. ¿Me confirman disponibilidad, por favor?`,
  );
}


