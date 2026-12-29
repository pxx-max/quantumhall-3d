import { NextResponse } from "next/server";

interface DoubtRequestBody {
  question?: string;
  topicTitle?: string;
  contextSummary?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as DoubtRequestBody;
    const question = (body.question ?? "").trim();

    if (!question) {
      return NextResponse.json(
        { error: "Question is required." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (!geminiKey && !openaiKey) {
      return NextResponse.json({
        available: false,
        fallback: true,
        message: "Cloud AI keys not configured; using local UE26PH151A/B knowledge base.",
      });
    }

    const systemPrompt =
      "You are a warm, crystal-clear Engineering Physics Professor at PES University teaching UE26PH151A/B (Unit III: Quantum Transport, Band Theory, Magnetism, Superconductivity & Qubits; Unit IV: Lasers, Resonators, Applications, Dielectrics & Nonlinear Optics). Answer the student's doubt concisely in 3-5 sentences with exact LaTeX wrapped in $...$ and one quick real-world intuition or exam tip.";

    const userPrompt = `Current Topic: ${body.topicTitle ?? "Engineering Physics"}\nContext: ${body.contextSummary ?? ""}\nStudent Doubt: ${question}`;

    if (geminiKey) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }],
              },
            ],
            generationConfig: {
              temperature: 0.35,
              maxOutputTokens: 350,
            },
          }),
        }
      );

      if (response.ok) {
        const data = (await response.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return NextResponse.json({
            available: true,
            fallback: false,
            answer: text,
            source: "cloud-ai",
          });
        }
      }
    }

    if (openaiKey) {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          temperature: 0.35,
          max_tokens: 350,
        }),
      });

      if (response.ok) {
        const data = (await response.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const text = data.choices?.[0]?.message?.content?.trim();
        if (text) {
          return NextResponse.json({
            available: true,
            fallback: false,
            answer: text,
            source: "cloud-ai",
          });
        }
      }
    }

    return NextResponse.json({
      available: false,
      fallback: true,
      message: "Cloud AI request did not return a response; falling back to local KB.",
    });
  } catch {
    return NextResponse.json({
      available: false,
      fallback: true,
      message: "Fallback to local curriculum knowledge base.",
    });
  }
}
