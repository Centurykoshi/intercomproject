// The public prototype runs without credentials and never contacts an AI provider.
export function POST() {
  return Response.json({ reply: "Chat is not available in this offline prototype." }, { status: 410 });
}
