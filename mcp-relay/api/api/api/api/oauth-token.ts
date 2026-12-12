import type { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(200).json({
    access_token: "rustudio_mcp_token",
    token_type: "Bearer",
    expires_in: 86400
  });
}
