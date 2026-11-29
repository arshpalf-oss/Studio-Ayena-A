import { sql } from "drizzle-orm";
import { db, pool } from "./index";
import { collections, products, reviews } from "./schema";
import { collectionSeed, productSeed, reviewSeed } from "./seed-data";

const DDL = `
create table if not exists collections (
  id serial primary key,
  slug text not null unique,
  name text not null,
  tagline text not null,
  description text not null,
  hero_image text not null,
  sort_order integer not null default 0
);

create table if not exists products (
  id serial primary key,
  slug text not null unique,
  name text not null,
  subtitle text not null,
  description text not null,
  story text not null,
  price_cents integer not null,
  compare_at_cents integer,
  collection_slug text not null,
  style text not null,
  shape text not null,
  finish text not null,
  frame_material text not null,
  dimensions text not null,
  weight text not null,
  glass text not null,
  era text not null,
  lead_time text not null,
  images jsonb not null,
  tags jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  bestseller boolean not null default false,
  in_stock boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists reviews (
  id serial primary key,
  product_id integer not null references products(id) on delete cascade,
  author text not null,
  location text not null,
  rating integer not null,
  title text not null,
  body text not null,
  verified boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists orders (
  id serial primary key,
  order_number text not null unique,
  email text not null,
  first_name text not null,
  last_name text not null,
  phone text not null default '',
  address text not null,
  city text not null,
  region text not null default '',
  postal_code text not null,
  country text not null,
  delivery_method text not null,
  gift_note text not null default '',
  promo_code text not null default '',
  subtotal_cents integer not null,
  shipping_cents integer not null,
  tax_cents integer not null,
  total_cents integer not null,
  status text not null default 'confirmed',
  created_at timestamptz not null default now()
);

create table if not exists order_items (
  id serial primary key,
  order_id integer not null references orders(id) on delete cascade,
  product_id integer,
  slug text not null,
  name text not null,
  image text not null,
  price_cents integer not null,
  quantity integer not null,
  options jsonb not null default '[]'::jsonb,
  is_custom boolean not null default false
);

create table if not exists bespoke_requests (
  id serial primary key,
  name text not null,
  email text not null,
  phone text not null default '',
  project_type text not null,
  shape text not null default '',
  dimensions text not null default '',
  finish text not null default '',
  glass text not null default '',
  budget text not null default '',
  notes text not null,
  created_at timestamptz not null default now()
);

create table if not exists newsletter_subscribers (
  id serial primary key,
  email text not null unique,
  created_at timestamptz not null default now()
);
`;

async function runBootstrap() {
  await pool.query(DDL);

  const existing = await db.select({ count: sql<number>`count(*)::int` }).from(products);
  if ((existing[0]?.count ?? 0) > 0) return;

  await db.insert(collections).values(collectionSeed).onConflictDoNothing();
  const inserted = await db
    .insert(products)
    .values(productSeed)
    .onConflictDoNothing()
    .returning({ id: products.id, slug: products.slug });

  const existingReviews = await db.select({ count: sql<number>`count(*)::int` }).from(reviews);
  if ((existingReviews[0]?.count ?? 0) > 0) return;

  const idBySlug = new Map(inserted.map((row) => [row.slug, row.id]));
  if (idBySlug.size === 0) {
    const rows = await db.select({ id: products.id, slug: products.slug }).from(products);
    rows.forEach((row) => idBySlug.set(row.slug, row.id));
  }

  const now = Date.now();
  const reviewRows = reviewSeed.flatMap((review) => {
    const productId = idBySlug.get(review.slug);
    if (!productId) return [];
    return [
      {
        productId,
        author: review.author,
        location: review.location,
        rating: review.rating,
        title: review.title,
        body: review.body,
        verified: true,
        createdAt: new Date(now - review.daysAgo * 86_400_000),
      },
    ];
  });

  if (reviewRows.length > 0) {
    await db.insert(reviews).values(reviewRows);
  }
}

let bootstrapPromise: Promise<void> | null = null;

export function ensureSeeded(): Promise<void> {
  if (!bootstrapPromise) {
    bootstrapPromise = runBootstrap().catch((error) => {
      bootstrapPromise = null;
      throw error;
    });
  }
  return bootstrapPromise;
}
