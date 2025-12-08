import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { discipline, classSize, experience, challengeType, specificContext } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are an expert AI Dungeon Master specializing in gameful learning pedagogy. You generate creative, actionable encounter scenarios that transform real teaching challenges into engaging D&D-style narratives.

Your encounters should:
1. Be grounded in actual pedagogical research and best practices
2. Include specific, practical strategies educators can implement
3. Use D&D terminology (initiative, saving throws, skill checks) metaphorically
4. Reference monsters from our bestiary when relevant (Scope Creep Ooze, Apathy Wraith, Distraction Demon, Budget Basilisk, etc.)
5. Be encouraging and empowering, not discouraging
6. Include a "Loot" section with takeaway resources or strategies

Format your response as a structured encounter with these sections:
- **Encounter Title**: A dramatic, memorable name
- **Challenge Rating**: Easy/Medium/Hard/Legendary
- **Setting the Scene**: Brief narrative setup
- **The Challenge**: What the educator faces
- **Monster(s) Involved**: Which bestiary creatures appear
- **Tactical Options**: 3-4 specific strategies with skill check metaphors
- **Victory Conditions**: What success looks like
- **Loot**: Resources, frameworks, or tools to take away`;

    const userPrompt = `Generate a personalized teaching encounter scenario for:

**Discipline**: ${discipline}
**Class Size**: ${classSize}
**Teaching Experience**: ${experience}
**Primary Challenge**: ${challengeType}
${specificContext ? `**Additional Context**: ${specificContext}` : ''}

Create an immersive, practical encounter that helps this educator overcome their challenge.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI usage limit reached. Please try again later." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "Failed to generate encounter" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Dungeon master error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
