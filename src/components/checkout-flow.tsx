"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, TruckIcon } from "@/components/icons";
import { useCart } from "@/lib/cart";
import { calculateTotals, deliveryPriceCents } from "@/lib/pricing";
import { DELIVERY_METHODS, PROMO_CODES } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";

const STEPS = ["Contact", "Delivery", "Payment", "Review"];

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "France",
  "Italy",
  "Germany",
  "Switzerland",
  "United Arab Emirates",
  "Canada",
  "Australia",
  "Singapore",
  "Other",
];

type Form = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  giftNote: string;
};

const EMPTY_FORM: Form = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  region: "",
  postalCode: "",
  country: "United States",
  giftNote: "",
};

export function CheckoutFlow() {
  const router = useRouter();
  const { lines, subtotalCents, hydrated, clearCart, updateQuantity, removeLine } = useCart();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(EMPTY_FORM);
  const [deliveryMethod, setDeliveryMethod] = useState("white-glove");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvc: "" });
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState("");
  const [promoMessage, setPromoMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const totals = calculateTotals(subtotalCents, deliveryMethod, promo);

  function update(key: keyof Form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }

  function validateStep(current: number): boolean {
    const next: Record<string, string> = {};
    if (current === 0) {
      if (!form.firstName.trim()) next.firstName = "Please enter a first name.";
      if (!form.lastName.trim()) next.lastName = "Please enter a last name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "A valid email is required.";
    }
    if (current === 1) {
      if (!form.address.trim()) next.address = "Please enter a delivery address.";
      if (!form.city.trim()) next.city = "Please enter a city.";
      if (!form.postalCode.trim()) next.postalCode = "Please enter a postal code.";
    }
    if (current === 2) {
      if (card.number.replace(/\s/g, "").length < 15) next.number = "Enter the full card number.";
      if (!card.name.trim()) next.name = "Enter the name on the card.";
      if (!/^\d{2}\s?\/\s?\d{2}$/.test(card.expiry)) next.expiry = "Use MM/YY.";
      if (!/^\d{3,4}$/.test(card.cvc)) next.cvc = "3 or 4 digits.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function goNext() {
    if (step < STEPS.length - 1 && !validateStep(step)) return;
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  }

  function applyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setPromo(code);
      setPromoMessage(`${PROMO_CODES[code].label} applied.`);
    } else {
      setPromo("");
      setPromoMessage("That code is not recognised.");
    }
  }

  async function placeOrder() {
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    setSubmitting(true);
    setServerError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: form,
          deliveryMethod,
          giftNote: form.giftNote,
          promoCode: promo,
          items: lines.map((line) => ({
            slug: line.slug,
            name: line.name,
            image: line.image,
            priceCents: line.priceCents,
            quantity: line.quantity,
            options: line.options,
            isCustom: Boolean(line.custom),
          })),
        }),
      });
      const data = (await response.json()) as { ok?: boolean; orderNumber?: string; error?: string };
      if (!response.ok || !data.ok || !data.orderNumber) {
        setServerError(data.error ?? "We could not place the order. Please try again.");
        setSubmitting(false);
        return;
      }
      clearCart();
      router.push(`/checkout/confirmation/${data.orderNumber}`);
    } catch {
      setServerError("Network hiccup — please try again.");
      setSubmitting(false);
    }
  }

  if (!hydrated) {
    return <div className="mx-auto max-w-[1400px] px-6 py-24 text-sm text-stone md:px-10">Preparing your salon…</div>;
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-[560px] px-6 py-24 text-center md:py-32">
        <p className="label text-brass">Checkout</p>
        <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
          Your salon is empty
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-stone">
          Nothing to check out just yet. Browse the collection or commission a mirror drawn
          entirely to your room.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/shop"
            className="bg-ink px-7 py-3.5 text-[0.66rem] tracking-[0.18em] text-cream uppercase transition hover:bg-espresso"
          >
            Shop the collection
          </Link>
          <Link
            href="/customize"
            className="border border-ink px-7 py-3.5 text-[0.66rem] tracking-[0.18em] uppercase transition hover:bg-ink hover:text-cream"
          >
            Design your own
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-10 md:px-10 md:py-14">
      <div className="flex flex-col justify-between gap-6 border-b border-espresso/12 pb-8 md:flex-row md:items-end">
        <div>
          <p className="label text-brass">Secure checkout</p>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.02]">
            Complete your commission
          </h1>
        </div>
        <div className="flex items-center gap-2 text-[0.66rem] tracking-[0.14em] text-stone uppercase">
          <TruckIcon size={16} className="text-brass" />
          Insured delivery · {lines.length} {lines.length === 1 ? "piece" : "pieces"}
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <ol className="flex items-center gap-2 sm:gap-3">
            {STEPS.map((label, index) => {
              const complete = index < step;
              const active = index === step;
              return (
                <li key={label} className="flex flex-1 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => index < step && setStep(index)}
                    className={`flex items-center gap-2 text-[0.62rem] tracking-[0.14em] uppercase transition ${
                      active ? "text-ink" : complete ? "text-brass" : "text-stone/60"
                    } ${index < step ? "cursor-pointer" : "cursor-default"}`}
                  >
                    <span
                      className={`grid h-6 w-6 place-items-center rounded-full border text-[0.6rem] ${
                        active
                          ? "border-ink bg-ink text-cream"
                          : complete
                            ? "border-brass bg-brass text-cream"
                            : "border-espresso/20 text-stone"
                      }`}
                    >
                      {complete ? <CheckIcon size={11} /> : index + 1}
                    </span>
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                  {index < STEPS.length - 1 ? (
                    <span className={`h-px flex-1 ${index < step ? "bg-brass" : "bg-espresso/15"}`} />
                  ) : null}
                </li>
              );
            })}
          </ol>

          <div className="mt-8 border border-espresso/12 bg-cream p-6 md:p-8">
            {step === 0 ? (
              <div>
                <h2 className="font-display text-2xl">Who is the mirror for?</h2>
                <p className="mt-1 text-[0.76rem] text-stone">
                  We use these details only for delivery and the receipt.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Field label="First name" error={errors.firstName}>
                    <input
                      value={form.firstName}
                      onChange={(event) => update("firstName", event.target.value)}
                      className="field"
                      autoComplete="given-name"
                    />
                  </Field>
                  <Field label="Last name" error={errors.lastName}>
                    <input
                      value={form.lastName}
                      onChange={(event) => update("lastName", event.target.value)}
                      className="field"
                      autoComplete="family-name"
                    />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      className="field"
                      autoComplete="email"
                    />
                  </Field>
                  <Field label="Telephone (optional)">
                    <input
                      value={form.phone}
                      onChange={(event) => update("phone", event.target.value)}
                      className="field"
                      autoComplete="tel"
                    />
                  </Field>
                </div>
                <label className="mt-4 flex items-start gap-2 text-[0.72rem] leading-relaxed text-stone">
                  <input type="checkbox" defaultChecked className="mt-0.5 accent-[#a17f4e]" />
                  Send me atelier notes and first access to new editions.
                </label>
              </div>
            ) : null}

            {step === 1 ? (
              <div>
                <h2 className="font-display text-2xl">Where shall we deliver?</h2>
                <p className="mt-1 text-[0.76rem] text-stone">
                  White-glove placement is complimentary above $5,000.
                </p>
                <div className="mt-5 grid gap-3">
                  <Field label="Address" error={errors.address}>
                    <input
                      value={form.address}
                      onChange={(event) => update("address", event.target.value)}
                      className="field"
                      placeholder="Street and number"
                      autoComplete="street-address"
                    />
                  </Field>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <Field label="City" error={errors.city}>
                      <input
                        value={form.city}
                        onChange={(event) => update("city", event.target.value)}
                        className="field"
                        autoComplete="address-level2"
                      />
                    </Field>
                    <Field label="State / region">
                      <input
                        value={form.region}
                        onChange={(event) => update("region", event.target.value)}
                        className="field"
                        autoComplete="address-level1"
                      />
                    </Field>
                    <Field label="Postal code" error={errors.postalCode}>
                      <input
                        value={form.postalCode}
                        onChange={(event) => update("postalCode", event.target.value)}
                        className="field"
                        autoComplete="postal-code"
                      />
                    </Field>
                  </div>
                  <Field label="Country">
                    <select
                      value={form.country}
                      onChange={(event) => update("country", event.target.value)}
                      className="field"
                      autoComplete="country-name"
                    >
                      {COUNTRIES.map((country) => (
                        <option key={country}>{country}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <p className="label mt-7 mb-3 text-[0.6rem]">Delivery method</p>
                <div className="space-y-2">
                  {DELIVERY_METHODS.map((method) => {
                    const price = deliveryPriceCents(method.id, subtotalCents);
                    const selected = deliveryMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setDeliveryMethod(method.id)}
                        aria-pressed={selected}
                        className={`flex w-full items-start justify-between gap-4 border px-4 py-3.5 text-left transition ${
                          selected ? "border-ink bg-ivory/70" : "border-espresso/15 hover:border-espresso/40"
                        }`}
                      >
                        <span>
                          <span className="block text-[0.82rem]">{method.name}</span>
                          <span className="mt-0.5 block text-[0.7rem] leading-relaxed text-stone">
                            {method.detail}
                          </span>
                        </span>
                        <span className="shrink-0 pt-0.5 text-[0.76rem]">
                          {method.id === "international"
                            ? "Quoted"
                            : price === 0
                              ? "Complimentary"
                              : formatPrice(price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div>
                <h2 className="font-display text-2xl">Payment</h2>
                <p className="mt-1 text-[0.76rem] text-stone">
                  Demonstration checkout — no card is charged and no card data is stored.
                </p>
                <div className="mt-5 grid gap-3">
                  <Field label="Card number" error={errors.number}>
                    <input
                      value={card.number}
                      onChange={(event) => {
                        const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
                        const spaced = digits.replace(/(.{4})/g, "$1 ").trim();
                        setCard((current) => ({ ...current, number: spaced }));
                        setErrors((current) => ({ ...current, number: "" }));
                      }}
                      placeholder="4242 4242 4242 4242"
                      inputMode="numeric"
                      className="field"
                      autoComplete="cc-number"
                    />
                  </Field>
                  <Field label="Name on card" error={errors.name}>
                    <input
                      value={card.name}
                      onChange={(event) => {
                        setCard((current) => ({ ...current, name: event.target.value }));
                        setErrors((current) => ({ ...current, name: "" }));
                      }}
                      className="field"
                      autoComplete="cc-name"
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Expiry (MM/YY)" error={errors.expiry}>
                      <input
                        value={card.expiry}
                        onChange={(event) => {
                          let value = event.target.value.replace(/[^\d]/g, "").slice(0, 4);
                          if (value.length > 2) value = `${value.slice(0, 2)}/${value.slice(2)}`;
                          setCard((current) => ({ ...current, expiry: value }));
                          setErrors((current) => ({ ...current, expiry: "" }));
                        }}
                        placeholder="09/28"
                        inputMode="numeric"
                        className="field"
                        autoComplete="cc-exp"
                      />
                    </Field>
                    <Field label="CVC" error={errors.cvc}>
                      <input
                        value={card.cvc}
                        onChange={(event) => {
                          setCard((current) => ({
                            ...current,
                            cvc: event.target.value.replace(/\D/g, "").slice(0, 4),
                          }));
                          setErrors((current) => ({ ...current, cvc: "" }));
                        }}
                        placeholder="123"
                        inputMode="numeric"
                        className="field"
                        autoComplete="cc-csc"
                      />
                    </Field>
                  </div>
                </div>
                <p className="mt-4 flex items-center gap-2 text-[0.7rem] text-stone">
                  <span className="grid h-5 w-5 place-items-center rounded-full border border-olive/40 text-olive">
                    <CheckIcon size={10} />
                  </span>
                  Encrypted 256-bit checkout · Insured in transit · Lifetime restoration
                </p>
              </div>
            ) : null}

            {step === 3 ? (
              <div>
                <h2 className="font-display text-2xl">A last look</h2>
                <dl className="mt-5 grid gap-5 text-[0.8rem] sm:grid-cols-2">
                  <div>
                    <dt className="text-[0.58rem] tracking-[0.16em] text-stone uppercase">Contact</dt>
                    <dd className="mt-1.5 leading-relaxed">
                      {form.firstName} {form.lastName}
                      <br />
                      {form.email}
                      {form.phone ? (
                        <>
                          <br />
                          {form.phone}
                        </>
                      ) : null}
                    </dd>
                    <button
                      type="button"
                      onClick={() => setStep(0)}
                      className="mt-2 text-[0.62rem] tracking-[0.12em] text-brass uppercase hover:text-ink"
                    >
                      Edit
                    </button>
                  </div>
                  <div>
                    <dt className="text-[0.58rem] tracking-[0.16em] text-stone uppercase">Delivery</dt>
                    <dd className="mt-1.5 leading-relaxed">
                      {form.address}
                      <br />
                      {form.city}
                      {form.region ? `, ${form.region}` : ""} {form.postalCode}
                      <br />
                      {form.country}
                    </dd>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="mt-2 text-[0.62rem] tracking-[0.12em] text-brass uppercase hover:text-ink"
                    >
                      Edit
                    </button>
                  </div>
                </dl>

                <div className="mt-6 border-t border-espresso/12 pt-5">
                  <p className="text-[0.58rem] tracking-[0.16em] text-stone uppercase">
                    Delivery method
                  </p>
                  <p className="mt-1.5 text-[0.8rem]">
                    {DELIVERY_METHODS.find((method) => method.id === deliveryMethod)?.name}
                  </p>
                </div>

                <label className="mt-5 block">
                  <span className="text-[0.58rem] tracking-[0.16em] text-stone uppercase">
                    Gift note or delivery instructions (optional)
                  </span>
                  <textarea
                    rows={3}
                    value={form.giftNote}
                    onChange={(event) => update("giftNote", event.target.value)}
                    placeholder="Please leave with the butler / lift access required…"
                    className="field mt-2 resize-none"
                  />
                </label>

                <div className="mt-6 border-t border-espresso/12 pt-5">
                  <p className="text-[0.58rem] tracking-[0.16em] text-stone uppercase">Items</p>
                  <ul className="mt-3 space-y-3">
                    {lines.map((line) => (
                      <li key={line.key} className="flex items-center justify-between gap-4 text-[0.78rem]">
                        <span>
                          {line.name}
                          <span className="ml-2 text-stone">
                            ×{line.quantity}
                            {line.options[0] ? ` · ${line.options[0].value}` : ""}
                          </span>
                        </span>
                        <span>{formatPrice(line.priceCents * line.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {serverError ? (
                  <p className="mt-5 border border-oxblood/30 bg-oxblood/5 px-4 py-3 text-[0.76rem] text-oxblood">
                    {serverError}
                  </p>
                ) : null}

                <button
                  type="button"
                  onClick={placeOrder}
                  disabled={submitting}
                  className="mt-6 w-full bg-ink px-6 py-4 text-[0.7rem] tracking-[0.2em] text-cream uppercase transition hover:bg-espresso disabled:opacity-60"
                >
                  {submitting ? "Placing your order…" : `Place order · ${formatPrice(totals.totalCents)}`}
                </button>
                <p className="mt-3 text-center text-[0.64rem] leading-relaxed text-stone">
                  By placing this order you accept our terms of sale. Payment is captured in this
                  demonstration only.
                </p>
              </div>
            ) : null}

            {step < 3 ? (
              <div className="mt-7 flex items-center justify-between gap-3 border-t border-espresso/12 pt-5">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStep((current) => Math.max(0, current - 1))}
                    className="inline-flex items-center gap-2 text-[0.66rem] tracking-[0.16em] text-stone uppercase hover:text-ink"
                  >
                    <ArrowLeftIcon size={14} /> Back
                  </button>
                ) : (
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 text-[0.66rem] tracking-[0.16em] text-stone uppercase hover:text-ink"
                  >
                    <ArrowLeftIcon size={14} /> Continue browsing
                  </Link>
                )}
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-[0.66rem] tracking-[0.18em] text-cream uppercase transition hover:bg-espresso"
                >
                  Continue <ArrowRightIcon size={14} />
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <aside className="lg:sticky lg:top-[124px] lg:self-start">
          <div className="border border-espresso/12 bg-ivory/60 p-6">
            <div className="flex items-center justify-between border-b border-espresso/12 pb-4">
              <h2 className="font-display text-xl">Your salon</h2>
              <Link href="/shop" className="text-[0.62rem] tracking-[0.12em] text-stone uppercase hover:text-ink">
                Edit
              </Link>
            </div>
            <ul className="mt-4 space-y-4">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-3">
                  <div className="relative h-[86px] w-[66px] shrink-0 overflow-hidden bg-ivory">
                    <Image src={line.image} alt={line.name} fill sizes="66px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-[0.98rem] leading-tight">{line.name}</p>
                      <button
                        type="button"
                        onClick={() => removeLine(line.key)}
                        aria-label={`Remove ${line.name}`}
                        className="text-[0.58rem] tracking-[0.1em] text-stone uppercase hover:text-oxblood"
                      >
                        Remove
                      </button>
                    </div>
                    {line.options.slice(0, 3).map((option) => (
                      <p key={option.label} className="mt-0.5 text-[0.66rem] text-stone">
                        {option.label}: {option.value}
                      </p>
                    ))}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center border border-espresso/20">
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.key, line.quantity - 1)}
                          className="px-2 text-xs text-stone hover:text-ink"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="px-1 text-[0.7rem]">{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.key, line.quantity + 1)}
                          className="px-2 text-xs text-stone hover:text-ink"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-[0.78rem]">{formatPrice(line.priceCents * line.quantity)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t border-espresso/12 pt-4">
              <div className="flex gap-2">
                <input
                  value={promoInput}
                  onChange={(event) => setPromoInput(event.target.value)}
                  placeholder="Promotional code"
                  aria-label="Promotional code"
                  className="field py-2.5! text-[0.76rem]"
                />
                <button
                  type="button"
                  onClick={applyPromo}
                  className="shrink-0 border border-ink px-4 text-[0.62rem] tracking-[0.14em] uppercase transition hover:bg-ink hover:text-cream"
                >
                  Apply
                </button>
              </div>
              {promoMessage ? (
                <p className={`mt-2 text-[0.66rem] ${promo ? "text-olive" : "text-oxblood"}`}>
                  {promoMessage}
                </p>
              ) : (
                <p className="mt-2 text-[0.62rem] text-stone">Try AYENA10 for a private client credit.</p>
              )}
            </div>

            <dl className="mt-4 space-y-2 border-t border-espresso/12 pt-4 text-[0.78rem]">
              <div className="flex justify-between">
                <dt className="text-stone">Subtotal</dt>
                <dd>{formatPrice(totals.subtotalCents)}</dd>
              </div>
              {totals.discountCents > 0 ? (
                <div className="flex justify-between text-olive">
                  <dt>Discount · {promo}</dt>
                  <dd>−{formatPrice(totals.discountCents)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between">
                <dt className="text-stone">Delivery</dt>
                <dd>
                  {totals.shippingCents === 0
                    ? deliveryMethod === "international"
                      ? "Quoted"
                      : "Complimentary"
                    : formatPrice(totals.shippingCents)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-stone">Estimated tax</dt>
                <dd>{formatPrice(totals.taxCents)}</dd>
              </div>
              <div className="mt-2 flex items-end justify-between border-t border-espresso/12 pt-3">
                <dt className="text-[0.62rem] tracking-[0.16em] uppercase">Total</dt>
                <dd className="font-display text-2xl">{formatPrice(totals.totalCents)}</dd>
              </div>
            </dl>
            <p className="mt-3 text-[0.62rem] leading-relaxed text-stone">
              All prices in USD. Insured worldwide shipping. Bespoke commissions reserve an atelier
              slot with a 50% deposit.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[0.58rem] tracking-[0.16em] text-stone uppercase">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-[0.66rem] text-oxblood">{error}</span> : null}
    </label>
  );
}
