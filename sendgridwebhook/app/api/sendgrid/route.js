export async function POST(req) {
  const body = await req.json();
  console.log("Received webhook data:", body);
  return Response.json({
    message: "Webhook received",
  });
}
