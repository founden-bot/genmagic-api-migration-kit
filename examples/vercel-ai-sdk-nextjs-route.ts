/**
 * Next.js App Router Route Handler using genmagic-ai-provider (Vercel AI SDK).
 * Install: npm install genmagic-ai-provider ai
 * Docs: https://genmagic.co/vercel-ai-sdk
 */
import { generateText, generateImage } from "ai";
import { genmagic } from "genmagic-ai-provider";

export async function POST(req: Request) {
  const { productName } = await req.json();

  const { text: headline } = await generateText({
    model: genmagic("anthropic/claude-haiku-5.5"),
    prompt: `Write one crisp 8-word launch headline for ${productName}.`,
  });

  const { image } = await generateImage({
    model: genmagic.image("google/gemini-nano-banana-3"),
    prompt: `Clean studio product photography of ${productName} on travertine stone`,
  });

  return Response.json({ headline, imageBase64: image.base64 });
}
