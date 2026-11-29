import { db } from "@/db";
import { ensureSeeded } from "@/db/bootstrap";
import { bespokeRequests } from "@/db/schema";

export const dynamic = "force-dynamic";

type Body = Record<string, unknown>;

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Body;

    const name = text(payload.name, 100);
    const email = text(payload.email, 160).toLowerCase();
    const phone = text(payload.phone, 60);
    const projectType = text(payload.projectType, 80) || "Private residence";
    const shape = text(payload.shape, 80);
    const dimensions = text(payload.dimensions, 120);
    const finish = text(payload.finish, 80);
    const glass = text(payload.glass, 80);
    const budget = text(payload.budget, 80);
    const notes = text(payload.notes, 2000);

    if (name.length < 2) {
      return Response.json({ ok: false, error: "Please tell us your name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ ok: false, error: "A valid email is required." }, { status: 400 });
    }
    if (notes.length < 10) {
      return Response.json(
        { ok: false, error: "A few details about the room would help us reply well." },
        { status: 400 },
      );
    }

    await ensureSeeded();
    const [row] = await db
      .insert(bespokeRequests)
      .values({
        name,
        email,
        phone,
        projectType,
        shape,
        dimensions,
        finish,
        glass,
        budget,
        notes,
      })
      .returning({ id: bespokeRequests.id });

    const reference = `BS-${String(row.id).padStart(4, "0")}`;
    return Response.json({ ok: true, reference });
  } catch (error) {
    console.error("bespoke request failed", error);
    return Response.json({ ok: false, error: "Could not send your brief." }, { status: 500 });
  }
}
