import { DELIVERY_METHODS, FREE_WHITE_GLOVE_THRESHOLD, PROMO_CODES, TAX_RATE } from "@/lib/catalog";

export function deliveryPriceCents(methodId: string, subtotalCents: number): number {
  if (methodId === "white-glove") {
    return subtotalCents >= FREE_WHITE_GLOVE_THRESHOLD ? 0 : 19000;
  }
  const method = DELIVERY_METHODS.find((item) => item.id === methodId);
  return method?.priceCents ?? 0;
}

export function deliveryLabel(methodId: string): string {
  return DELIVERY_METHODS.find((item) => item.id === methodId)?.name ?? "White-glove delivery";
}

export function discountCents(subtotalCents: number, promoCode: string): number {
  const promo = PROMO_CODES[promoCode.trim().toUpperCase()];
  if (!promo) return 0;
  return Math.round((subtotalCents * promo.percentOff) / 100);
}

export type Totals = {
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
  promoLabel: string | null;
};

export function calculateTotals(
  subtotalCents: number,
  methodId: string,
  promoCode: string,
): Totals {
  const code = promoCode.trim().toUpperCase();
  const discount = discountCents(subtotalCents, code);
  const shipping = deliveryPriceCents(methodId, subtotalCents);
  const taxable = Math.max(subtotalCents - discount, 0);
  const tax = Math.round(taxable * TAX_RATE);
  return {
    subtotalCents,
    discountCents: discount,
    shippingCents: shipping,
    taxCents: tax,
    totalCents: taxable + shipping + tax,
    promoLabel: PROMO_CODES[code]?.label ?? null,
  };
}

export function generateOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const random = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `AY-${stamp}${random}`;
}
