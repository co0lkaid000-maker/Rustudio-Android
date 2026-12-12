import type { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
  const redirectUri = req.query.redirect_uri as string;
  const state = req.query.state as string;
  if (!redirectUri) return res.status(400).send("Missing redirect_uri");
  const url = new URL(redirectUri);
  url.searchParams.set("code", "rustudio_ok");
  if (state) url.searchParams.set("state", state);
  res.redirect(302, url.toString());
}
