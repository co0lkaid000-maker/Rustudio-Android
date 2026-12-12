import type { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
  const base = "https://rustudio-android-mcp-relay-nine.vercel.app";
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(200).json({
    issuer: base,
    authorization_endpoint: `${base}/api/oauth-authorize`,
    token_endpoint: `${base}/api/oauth-token`,
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code"],
    code_challenge_methods_supported: ["S256", "plain"],
    token_endpoint_auth_methods_supported: ["client_secret_post", "client_secret_basic", "none"]
  });
}
