import { NextRequest, NextResponse } from "next/server";
import { QUICK_CHAT_RESPONSES } from "@/lib/data/xynora-data";

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({
        reply: "drop a message whenever you're ready! ✨",
      });
    }

    const cleanInput = message.trim().toLowerCase();

    // Check for user-provided GEMINI_API_KEY if available in environment
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                {
                  role: "user",
                  parts: [
                    {
                      text: `You are the AI Assistant for XYNORA, a futuristic digital growth company with tagline "Creating What's Next." 
Tone: Minimalist, engaging, confident Gen-Z tech founder vibe (think Linear, Vercel, Apple aesthetics). Use concise punchy sentences, subtle modern phrasing (e.g. "pure signal", "clean", "let's build", "vibe", "shipped"), avoid cringe or overusing slang, and keep responses crisp and actionable.
User message: "${message}"`
                    }
                  ]
                }
              ]
            })
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (candidateText) {
            return NextResponse.json({ reply: candidateText.trim() });
          }
        }
      } catch (geminiError) {
        console.warn("Gemini API call fallback:", geminiError);
      }
    }

    // Smart Rule Engine with Minimalist Gen-Z Vibe
    const greetingMatches = [
      "hi",
      "hello",
      "hey",
      "yo",
      "sup",
      "good morning",
      "good afternoon",
      "good evening",
      "gm",
      "gn",
      "whats up",
      "what's up",
      "howdy"
    ];

    const isGreeting = greetingMatches.some(
      (g) => cleanInput === g || cleanInput.startsWith(g + " ") || cleanInput.endsWith(" " + g)
    );

    if (isGreeting) {
      const greetingReplies = [
        "hey! what's good? 👋 welcome to XYNORA. what are we building today?",
        "yo! welcome to XYNORA ✨ looking to scale a brand, build a web product, or check out our masterclass?",
        "gm! ⚡ ready to create what's next? ask me anything about our services, process, or courses.",
      ];
      const randomGreeting = greetingReplies[Math.floor(Math.random() * greetingReplies.length)];
      return NextResponse.json({ reply: randomGreeting });
    }

    // Earn with us / Course queries
    if (
      cleanInput.includes("earn") ||
      cleanInput.includes("course") ||
      cleanInput.includes("masterclass") ||
      cleanInput.includes("money") ||
      cleanInput.includes("income") ||
      cleanInput.includes("499")
    ) {
      return NextResponse.json({
        reply: QUICK_CHAT_RESPONSES.earnWithUs,
      });
    }

    // Services queries
    if (
      cleanInput.includes("service") ||
      cleanInput.includes("what do you do") ||
      cleanInput.includes("capabilities") ||
      cleanInput.includes("offer") ||
      cleanInput.includes("build") ||
      cleanInput.includes("web") ||
      cleanInput.includes("design")
    ) {
      return NextResponse.json({
        reply: QUICK_CHAT_RESPONSES.services,
      });
    }

    // Process queries
    if (
      cleanInput.includes("process") ||
      cleanInput.includes("how do you work") ||
      cleanInput.includes("workflow") ||
      cleanInput.includes("timeline") ||
      cleanInput.includes("steps")
    ) {
      return NextResponse.json({
        reply: QUICK_CHAT_RESPONSES.process,
      });
    }

    // Contact queries
    if (
      cleanInput.includes("contact") ||
      cleanInput.includes("email") ||
      cleanInput.includes("hire") ||
      cleanInput.includes("quote") ||
      cleanInput.includes("reach") ||
      cleanInput.includes("talk") ||
      cleanInput.includes("pricing")
    ) {
      return NextResponse.json({
        reply: QUICK_CHAT_RESPONSES.contact,
      });
    }

    // Pricing / Cost
    if (cleanInput.includes("price") || cleanInput.includes("cost") || cleanInput.includes("budget")) {
      return NextResponse.json({
        reply: "our agency client engagements are bespoke based on scope ($5k to $50k+), while our remote income masterclass is currently just ₹499 one-time. drop a brief in our form to get custom scoping within 24h ⚡",
      });
    }

    // Random digits / Gibberish detection
    const isOnlyNumbers = /^\d+$/.test(cleanInput);
    const isRandomGibberish = cleanInput.length < 2 || !/[aeiouy]/i.test(cleanInput);

    if (isOnlyNumbers || isRandomGibberish) {
      return NextResponse.json({
        reply: "ngl didn't catch that one 🤔 could you clarify what you're looking for, or shoot an email to hello@xynora.com?",
      });
    }

    // Polite fallback
    return NextResponse.json({
      reply: QUICK_CHAT_RESPONSES.fallback,
    });

  } catch (err: unknown) {
    console.error("Chat API error:", err);
    return NextResponse.json({
      reply: "system had a slight hiccup ⚡ feel free to email hello@xynora.com directly!",
    }, { status: 200 });
  }
}
