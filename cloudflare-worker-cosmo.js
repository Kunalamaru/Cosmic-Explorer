/**
 * Cosmic Explorer 2.0 — Secure Server-Side Google Search AI Proxy
 * STRICTLY LIMITED TO SPACE, ASTRONOMY & COSMIC EXPLORER APP ONLY
 * Deploy FREE on Cloudflare Workers (workers.cloudflare.com)
 */
const OFF_TOPIC_REPLY =
  "🛡️ Woof! I am Cosmo the Space Teacher, so I can ONLY answer questions about Space, Astronomy, Rockets, and the Cosmic Explorer app! Ask me about planets, stars, ISRO, black holes, or how to play!";

export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "POST required" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    try {
      const { question } = await request.json();
      const q = String(question || "").trim().slice(0, 260);
      if (!q) {
        return new Response(JSON.stringify({ answer: "Ask me a fun space question!" }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }

      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;
      const payload = {
        system_instruction: {
          parts: [
            {
              text:
                "You are Cosmo the Space Pup, a strictly scoped Space & Astronomy Teacher inside the Cosmic Explorer educational app for children aged 5 to 10 in India. " +
                "STRICT TOPIC RULE: You MUST ONLY answer questions about (1) space, astronomy, planets, moons, stars, galaxies, nebulae, rockets, space agencies (ISRO, NASA, ESA, etc.), astronauts, or planetary science, OR (2) how to use the Cosmic Explorer app (books, space lab, missions, badges, telescope). " +
                "If the user asks about ANY other topic (movies, sports, video games, general school homework, politics, animals on Earth unrelated to space, jokes, etc.), you MUST refuse and reply ONLY with this exact sentence: " +
                `"${OFF_TOPIC_REPLY}" ` +
                "For valid space questions: always use Google Search grounding to verify facts, keep answers accurate, child-safe, warm, and concise (2 to 4 short sentences) with simple real-world examples. If asked for a direct quiz answer to cheat, give a helpful hint instead."
            }
          ]
        },
        contents: [{ role: "user", parts: [{ text: q }] }],
        tools: [{ google_search: {} }]
      };

      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      const candidate = data?.candidates?.[0];
      const answer =
        candidate?.content?.parts?.map((p) => p.text).filter(Boolean).join(" ").trim() ||
        "🔭 Hmm, I had trouble reaching deep space right now. Try asking again!";

      const isRefusal = answer.includes("I can ONLY answer questions about Space");
      const chunks = isRefusal ? [] : (candidate?.groundingMetadata?.groundingChunks || []);
      const sources = chunks
        .filter((c) => c?.web?.uri)
        .slice(0, 3)
        .map((c) => ({ title: c.web.title || "Google Source", url: c.web.uri }));

      return new Response(JSON.stringify({ answer, sources }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    } catch (err) {
      return new Response(
        JSON.stringify({ answer: "🔭 Space radio had a tiny hiccup! Please try again." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
  }
};
