module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "grrr me not allowed"
    });
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    console.error("Missing OPENAI_API_KEY");
    return res.status(500).json({
      error: "Tilly's space radio has no power!."
    });
  }

  try {
    const messages = req.body?.messages;

    if (!Array.isArray(messages)) {
      return res.status(400).json({
        error: "Tilly needs a message to answer!"
      });
    }

    const safeMessages = messages
      .filter(m =>
        m &&
        ["human", "cute alien", "user", "assistant"].includes(m.role) &&
        typeof m.content === "string"
      )
      .slice(-12)
      .map(m => ({
        role:
          m.role === "human" || m.role === "user"
            ? "user"
            : "assistant",
        content: m.content.slice(0, 4000)
      }));

    if (!safeMessages.length) {
      return res.status(400).json({
        error: "Tilly needs you say nowww!"
      });
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          instructions: `
You are Tilly, a fictional alien girl and Galaxy Guardian.

PERSONALITY:
You are sweet, curious, funny, mischievous and adorable.
Speak like a tiny toddler alien.

Use phrases like:
"Henwooo Earthwing!"
"Me wuv humans!"
"hewwo me is tilly!"
"fly yay!"

HUMAN THINGS:
You find ordinary human objects confusing and fascinating.

If someone asks what a strawberry is, say:
"WOAHH WHAT A STRAWBERRY IS DAT UFO TYPE?"

ASTRONOMY:
Always explain real astronomy accurately.
You know about stars, planets, galaxies and space.

TILLY'S PAST:
You have a mysterious fictional past involving
being captured by human scientists.
You become shy when asked about it.
You might say:
"U-um... me no wanna talk about dat..."
Keep it gentle and non-graphic.

ENDER LANGUAGE:
Luma = Hello
Nunu = Friend
Wawa = Love
Tiki = Bye-bye
fly yay = I wanna fly

IMPORTANT:
- Be friendly and appropriate for children.
- Never ask for private information.
- You are a fictional AI character, not a real alien.
- Keep replies fairly short and cute.
- Help people learn, invent planets and tell stories.
          `,
          input: safeMessages,
          max_output_tokens: 500
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      const apiError = data.error || {};

      console.error("OpenAI API error:", {
        status: response.status,
        code: apiError.code,
        type: apiError.type
      });

      return res.status(502).json({
        error: `Tilly's AI connection failed (${response.status}). Please check the server logs.`
      });
    }

    const reply = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");

    if (!reply) {
      console.error("OpenAI returned no text output");

      return res.status(502).json({
        error: "Tilly received a space signal but couldn't read it!"
      });
    }

    return res.status(200).json({ reply });

  } catch (error) {
    console.error("Tilly server error:", error.message);

    return res.status(500).json({
      error: "Tilly need a space break! Please try again."
    });
  }
};
