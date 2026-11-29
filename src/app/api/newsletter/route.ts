import { db } from "@/db";
import { ensureSeeded } from "@/db/bootstrap";
import { newsletterSubscribers } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as { email?: unknown };
    const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase().slice(0, 160) : "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    await ensureSeeded();
    await db.insert(newsletterSubscribers).values({ email }).onConflictDoNothing();

    return Response.json({ ok: true, message: "You are on the list — welcome to the house." });
  } catch (error) {
    console.error("newsletter signup failed", error);
    return Response.json({ ok: false, error: "Could not add you to the list." }, { status: 500 });
  }
}
