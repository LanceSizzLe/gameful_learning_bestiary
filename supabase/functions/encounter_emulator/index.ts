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
    const { action, scenario, history, choice, discipline } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    let systemPrompt = "";
    let userPrompt = "";

    if (action === "start") {
      systemPrompt = `You are an interactive classroom encounter simulator. Create immersive, educational choose-your-own-adventure scenarios where educators practice responding to classroom challenges.

Your response MUST be valid JSON with this exact structure:
{
  "title": "Encounter title",
  "narrative": "2-3 paragraphs setting the scene and presenting the challenge. Use vivid, engaging language.",
  "choices": [
    {"id": "a", "text": "Choice description (brief, action-oriented)", "approach": "teaching approach this represents"},
    {"id": "b", "text": "Choice description", "approach": "teaching approach"},
    {"id": "c", "text": "Choice description", "approach": "teaching approach"}
  ],
  "monster": "Name of the bestiary monster being faced (e.g., Apathy Wraith, Distraction Demon, Scope Creep Ooze)"
}

Make scenarios realistic, based on actual classroom situations. Reference these bestiary monsters when relevant:
- Apathy Wraith: student disengagement
- Distraction Demon: attention issues
- Scope Creep Ooze: projects expanding beyond control
- Budget Basilisk: resource constraints
- Red Tape: bureaucratic obstacles
- Skeptic Specter: stakeholder resistance
- Glitch Gremlin: technology failures`;

      userPrompt = `Create a classroom encounter scenario for a ${discipline || "general education"} educator.

The scenario should present a realistic teaching challenge that requires quick thinking and pedagogical skill. Make the choices meaningfully different—representing different teaching philosophies or approaches.

Return ONLY valid JSON, no markdown formatting or code blocks.`;
    } else if (action === "continue") {
      systemPrompt = `You are continuing an interactive classroom encounter simulation. Based on the educator's choice, advance the story.

Your response MUST be valid JSON with this exact structure:
{
  "narrative": "2-3 paragraphs describing what happens after their choice. Include consequences, student reactions, and new developments.",
  "outcome": "positive" | "neutral" | "challenging",
  "insight": "A brief pedagogical insight or tip related to their choice (1-2 sentences)",
  "choices": [
    {"id": "a", "text": "Next choice description", "approach": "teaching approach"},
    {"id": "b", "text": "Next choice description", "approach": "teaching approach"},
    {"id": "c", "text": "Next choice description", "approach": "teaching approach"}
  ],
  "isConclusion": false
}

OR if this should be the final scene:
{
  "narrative": "Conclusion paragraphs wrapping up the encounter",
  "outcome": "success" | "partial" | "learning",
  "insight": "Key pedagogical takeaway",
  "reflection": "Questions for the educator to reflect on",
  "xpGained": "What experience was earned (e.g., +50 XP in Classroom Management)",
  "isConclusion": true
}

Make outcomes realistic—not every path leads to perfect success, but all paths offer learning opportunities.`;

      const historyNarrative = history.map((h: any, i: number) => 
        `Scene ${i + 1}: ${h.narrative}\nChoice made: ${h.choiceMade}`
      ).join("\n\n");

      userPrompt = `Previous encounter history:
${historyNarrative}

The educator chose: "${choice}"

Continue the encounter based on this choice. After 3-4 choices, bring the scenario to a meaningful conclusion.

Return ONLY valid JSON, no markdown formatting or code blocks.`;
    }

    console.log("Encounter simulator action:", action);
    console.log("User prompt:", userPrompt.substring(0, 200));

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
        stream: false,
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
      return new Response(JSON.stringify({ error: "Failed to generate scenario" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("No content in AI response");
    }

    // Parse the JSON from the response (handle potential markdown code blocks)
    let parsed;
    try {
      // Remove markdown code blocks if present
      let cleanContent = content.trim();
      if (cleanContent.startsWith("```json")) {
        cleanContent = cleanContent.slice(7);
      } else if (cleanContent.startsWith("```")) {
        cleanContent = cleanContent.slice(3);
      }
      if (cleanContent.endsWith("```")) {
        cleanContent = cleanContent.slice(0, -3);
      }
      parsed = JSON.parse(cleanContent.trim());
    } catch (parseError) {
      console.error("Failed to parse AI response:", content);
      throw new Error("Invalid response format from AI");
    }

    return new Response(JSON.stringify(parsed), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Encounter simulator error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
