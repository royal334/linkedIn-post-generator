import { Groq } from 'groq-sdk'

export async function POST(request: Request) {
  const { topic, selectedTone } = await request.json();

  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

     const prompt = `Generate a LinkedIn post based on the topic: "${topic}"

Tone: ${selectedTone}

Guidelines:
- Start with a strong hook
- Keep it concise but valuable
- Use relatable storytelling if needed
- NO emojis unless the tone suggests
- Add 1-3 relevant hashtags at the end
     `;

     const completion = await groq.chat.completions.create({
     model: "llama-3.3-70b-versatile",
     messages: [
          { role: "user", content: prompt }
     ],
     temperature:0.8,
     });

     const content = completion.choices[0]?.message?.content || "Unable to generate post.";


     return new Response(JSON.stringify(content), {
     headers: { 'Content-Type': 'application/json' },
     });
}