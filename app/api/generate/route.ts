import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: Request) {
  const { jobDesc, resumeText } = await req.json();

  if (!jobDesc || !resumeText) {
    return Response.json({ error: "Missing job description or resume." }, { status: 400 });
  }

  const prompt = `You are a professional cover letter writer. Write a compelling, personalized cover letter based on the job description and resume provided.

Guidelines:
- Address the specific role and company from the job description
- Highlight 2-3 of the most relevant experiences/skills from the resume
- Keep it to 3-4 paragraphs, under 400 words
- Sound confident and human — not generic or robotic
- Do NOT use placeholder text like [Your Name] — end with "Sincerely," and leave a blank line for their name
- Do NOT include a subject line or email headers

JOB DESCRIPTION:
${jobDesc}

RESUME:
${resumeText}

Write the cover letter now:`;

  const stream = await client.messages.stream({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const encoder = new TextEncoder();

  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (
          chunk.type === "content_block_delta" &&
          chunk.delta.type === "text_delta"
        ) {
          controller.enqueue(encoder.encode(chunk.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
