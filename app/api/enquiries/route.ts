const unavailable = () => Response.json({ error: "Save unavailable" }, { status: 503 });

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return new Response(null, { status: 415 });
  }
  if (Number(request.headers.get("content-length")) > 32768) {
    return new Response(null, { status: 413 });
  }
  try {
    const response = await fetch("http://127.0.0.1:8019/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: await request.arrayBuffer(),
      signal: AbortSignal.timeout(9000),
    });
    if (response.status === 413) return new Response(null, { status: 413 });
    if (![200, 201, 400, 409, 422].includes(response.status)) return unavailable();
    return Response.json(await response.json(), { status: response.status });
  } catch {
    return unavailable();
  }
}
