const ok = () => new Response(null, { status: 204 });

export async function POST(req: Request) {
  return ok();
}
