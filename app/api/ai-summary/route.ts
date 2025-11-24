import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const answers = body.answers;

  const text = Object.entries(answers)
    .map(([q, a]) => `Question: ${q}\nAnswer: ${a ? "Yes" : "No"}`)
    .join("\n");

  try {
    const res = await fetch(
      "https://api-inference.huggingface.co/models/google/flan-t5-base",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: text }),
      }
    );

    const data = await res.json();
    const summary = data[0]?.summary_text || "No summary generated";

    return NextResponse.json({ summary });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ summary: "Error generating summary" });
  }
}
