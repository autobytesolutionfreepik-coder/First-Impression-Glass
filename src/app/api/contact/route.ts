import { NextResponse } from 'next/server';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    phone: clean(body.phone, 30),
    subject: clean(body.subject, 200),
    message: clean(body.message, 5000),
    source: clean(body.source, 60),
    design: clean(body.design, 500),
  };

  if (!lead.name) return NextResponse.json({ error: 'Name is required' }, { status: 422 });
  if (!EMAIL.test(lead.email)) return NextResponse.json({ error: 'A valid email is required' }, { status: 422 });
  if (lead.message.length < 10) return NextResponse.json({ error: 'Message is too short' }, { status: 422 });

  // TODO(email): deliver `lead` via Resend / SMTP using env vars (see AGENTS.md §8).
  return NextResponse.json({ ok: true });
}
