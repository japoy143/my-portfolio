import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const tapeUrl = process.env.TAPE_URL;

    if (!tapeUrl) {
      return res.status(500).json({
        error: "TAPE_URL is not configured",
      });
    }

    const response = await fetch(tapeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req.body),
    });

    const text = await response.text();

    return res.status(response.status).send(text);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Failed to send to Tape",
    });
  }
}
