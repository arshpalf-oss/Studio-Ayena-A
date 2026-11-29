import { and, asc, desc, eq, getTableColumns, gte, ilike, inArray, lte, or, sql } from "drizzle-orm";
import type { SQL } from "drizzle-orm";
import { db } from "@/db";
import { ensureSeeded } from "@/db/bootstrap";
import {
  collections,
  orderItems,
  orders,
  products,
  reviews,
  type Collection,
  type Order,
  type OrderItem,
  type Product,
  type Review,
} from "@/db/schema";
import { PRICE_BANDS } from "@/lib/catalog";

export type ProductWithRating = Product & {
  ratingAvg: number;
  reviewCount: number;
};

const ratingAvgSql = sql<number>`coalesce((select avg(r.rating) from reviews r where r.product_id = ${products.id}), 0)::float8`;
const reviewCountSql = sql<number>`(select count(*) from reviews r where r.product_id = ${products.id})::int`;

const productSelection = {
  ...getTableColumns(products),
  ratingAvg: ratingAvgSql,
  reviewCount: reviewCountSql,
};

export type ProductFilters = {
  collections?: string[];
  styles?: string[];
  shapes?: string[];
  finishes?: string[];
  bands?: string[];
  q?: string;
  sort?: string;
  inStockOnly?: boolean;
};

function buildConditions(filters: ProductFilters): SQL | undefined {
  const conditions: (SQL | undefined)[] = [];

  if (filters.collections?.length) {
    conditions.push(inArray(products.collectionSlug, filters.collections));
  }
  if (filters.styles?.length) {
    conditions.push(inArray(products.style, filters.styles));
  }
  if (filters.shapes?.length) {
    conditions.push(inArray(products.shape, filters.shapes));
  }
  if (filters.finishes?.length) {
    conditions.push(
      or(
        ...filters.finishes.map((finish) => {
          if (finish === "gold") return ilike(products.finish, "%gold%");
          if (finish === "brass") return ilike(products.finish, "%brass%");
          if (finish === "steel") return ilike(products.finish, "%steel%");
          if (finish === "wood") return ilike(products.finish, "%oak%");
          if (finish === "ivory") return ilike(products.finish, "%ivory%");
          return or(ilike(products.finish, "%silver%"), ilike(products.finish, "%nickel%"));
        }),
      ),
    );
  }
  if (filters.bands?.length) {
    const bandConditions = filters.bands
      .map((band) => PRICE_BANDS.find((item) => item.value === band))
      .filter((band): band is (typeof PRICE_BANDS)[number] => Boolean(band))
      .map((band) => {
        const upper = band.max === null ? undefined : lte(products.priceCents, band.max);
        return upper
          ? and(gte(products.priceCents, band.min), upper)
          : gte(products.priceCents, band.min);
      });
    if (bandConditions.length) conditions.push(or(...bandConditions));
  }
  if (filters.q && filters.q.trim().length > 0) {
    const term = `%${filters.q.trim()}%`;
    conditions.push(
      or(
        ilike(products.name, term),
        ilike(products.subtitle, term),
        ilike(products.description, term),
        ilike(products.finish, term),
        ilike(products.collectionSlug, term),
        sql`${products.tags}::text ilike ${term}`,
      ),
    );
  }
  if (filters.inStockOnly) {
    conditions.push(eq(products.inStock, true));
  }

  const active = conditions.filter((condition): condition is SQL => Boolean(condition));
  return active.length ? and(...active) : undefined;
}

function buildOrder(sort?: string) {
  switch (sort) {
    case "price-asc":
      return [asc(products.priceCents)];
    case "price-desc":
      return [desc(products.priceCents)];
    case "newest":
      return [desc(products.createdAt), asc(products.sortOrder)];
    case "rating":
      return [desc(ratingAvgSql), desc(reviewCountSql)];
    default:
      return [desc(products.featured), desc(products.bestseller), asc(products.sortOrder)];
  }
}

export async function listProducts(filters: ProductFilters = {}): Promise<ProductWithRating[]> {
  await ensureSeeded();
  const where = buildConditions(filters);
  const query = db.select(productSelection).from(products);
  const rows = where ? await query.where(where).orderBy(...buildOrder(filters.sort)) : await query.orderBy(...buildOrder(filters.sort));
  return rows;
}

export async function getFeaturedProducts(limit = 4): Promise<ProductWithRating[]> {
  await ensureSeeded();
  return db
    .select(productSelection)
    .from(products)
    .where(eq(products.featured, true))
    .orderBy(desc(products.bestseller), asc(products.sortOrder))
    .limit(limit);
}

export async function getBestsellers(limit = 4): Promise<ProductWithRating[]> {
  await ensureSeeded();
  return db
    .select(productSelection)
    .from(products)
    .where(eq(products.bestseller, true))
    .orderBy(asc(products.sortOrder))
    .limit(limit);
}

export async function getCollections(): Promise<Collection[]> {
  await ensureSeeded();
  return db.select().from(collections).orderBy(asc(collections.sortOrder));
}

export async function getCollection(slug: string): Promise<Collection | null> {
  await ensureSeeded();
  const rows = await db.select().from(collections).where(eq(collections.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getProduct(slug: string): Promise<ProductWithRating | null> {
  await ensureSeeded();
  const rows = await db.select(productSelection).from(products).where(eq(products.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getProductReviews(productId: number, limit = 30): Promise<Review[]> {
  await ensureSeeded();
  return db
    .select()
    .from(reviews)
    .where(eq(reviews.productId, productId))
    .orderBy(desc(reviews.createdAt))
    .limit(limit);
}

export async function getRelatedProducts(
  collectionSlug: string,
  excludeSlug: string,
  limit = 3,
): Promise<ProductWithRating[]> {
  await ensureSeeded();
  return db
    .select(productSelection)
    .from(products)
    .where(and(eq(products.collectionSlug, collectionSlug), sql`${products.slug} <> ${excludeSlug}`))
    .orderBy(desc(products.featured), asc(products.sortOrder))
    .limit(limit);
}

export async function getReviewHighlights(limit = 3): Promise<
  (Review & { productName: string; productSlug: string })[]
> {
  await ensureSeeded();
  return db
    .select({
      ...getTableColumns(reviews),
      productName: products.name,
      productSlug: products.slug,
    })
    .from(reviews)
    .innerJoin(products, eq(products.id, reviews.productId))
    .where(eq(reviews.rating, 5))
    .orderBy(desc(reviews.createdAt))
    .limit(limit);
}

export async function getCatalogStats(): Promise<{
  productCount: number;
  reviewCount: number;
  averageRating: number;
}> {
  await ensureSeeded();
  const [productRow] = await db.select({ count: sql<number>`count(*)::int` }).from(products);
  const [reviewRow] = await db
    .select({
      count: sql<number>`count(*)::int`,
      average: sql<number>`coalesce(avg(rating), 0)::float8`,
    })
    .from(reviews);
  return {
    productCount: productRow?.count ?? 0,
    reviewCount: reviewRow?.count ?? 0,
    averageRating: reviewRow?.average ?? 0,
  };
}

export async function getOrderWithItems(
  orderNumber: string,
): Promise<{ order: Order; items: OrderItem[] } | null> {
  await ensureSeeded();
  const [order] = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber)).limit(1);
  if (!order) return null;
  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
  return { order, items };
}
