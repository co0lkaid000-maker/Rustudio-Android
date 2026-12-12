import type { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  res.status(201).json({
    client_id: "rustudio_client",
    client_secret: "rustudio_secret",
    redirect_uris: body.redirect_uris || [],
    grant_types: ["authorization_code"],
    response_types: ["code"],
    token_endpoint_auth_method: "none"
  });
}
