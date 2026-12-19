import type { CartItem } from "./cart";

const STORAGE_KEY = "el-padrino-pedido-v1";

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item["key"] === "string" &&
    typeof item["productId"] === "string" &&
    typeof item["name"] === "string" &&
    typeof item["quantity"] === "number" &&
    Number.isInteger(item["quantity"]) &&
    item["quantity"] > 0 &&
    typeof item["unitPrice"] === "number" &&
    item["unitPrice"] >= 0 &&
    (item["detail"] === undefined || typeof item["detail"] === "string")
  );
}

export function loadCart(): CartItem[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter(isCartItem) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // El pedido sigue funcionando en memoria si el navegador bloquea el almacenamiento.
  }
}


