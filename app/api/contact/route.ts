const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const kind = body.kind === "newsletter" ? "newsletter" : "contact";
  const email = text(body.email, 200);
  if (!EMAIL.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const payload: Record<string, string> = { kind, email };
  if (kind === "contact") {
    payload.name = text(body.name, 120);
    payload.phone = text(body.phone, 40);
    payload.message = text(body.message, 4000);
    if (!payload.name || !payload.message) {
      return Response.json({ error: "Please add your name and a message." }, { status: 400 });
    }
  }

  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) {
    console.warn("FORM_WEBHOOK_URL is not set, so this submission was not delivered.");
    return Response.json(
      { error: "Online messages are not available yet. Please call or email us instead." },
      { status: 503 },
    );
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);

  if (!res?.ok) {
    return Response.json(
      { error: "Your message could not be sent. Please try again or call us." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
