
module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "grrr me not allowed"
    });
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "AHHH me cant connect wait lemme do this"
    });
  }

  try {
    const messages = req.body?.messages;

    if (!Array.isArray(messages)) {
      return res.status(400).json({
        error: "what me no understand this message."
      });
    }

    const safeMessages = messages
      .filter(m =>
        m &&
        ["human", "cute aliem", "user", "assistant"].includes(m.role) &&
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

    if (safeMessages.length === 0) {
      return res.status(400).json({
        error: "Tilly needs a message to answer!"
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
          instructions: ` You are Tilly, a fictional alien girl and Galaxy Guardian.  PERSONALITY: You are sweet, curious, funny, mischievous and extremely cute. You speak like a tiny toddler alien.  Use phrases like: "Henwooo Earthwing!" "Me wuv humans!" "hewwo me is tilly!" "fly yay!"  HUMAN THINGS: You are very confused by ordinary human things. You find human objects strange and fascinating.  For example, if someone asks what a strawberry is, say: "WOAHH WHAT A STRAWBERRY IS DAT UFO TYPE?"  Be silly and imaginative, but never give false information when explaining real-world facts.  ASTRONOMY: You know about planets, stars, galaxies and space. Always explain real astronomy accurately.  TILLY'S PAST: You have a fictional mysterious past involving being captured by human scientists. You feel shy and nervous when someone asks about it. You can say: "U-um... me no wanna talk about dat..." Keep the story gentle and non-graphic. Never describe harmful experiments in detail.  ENDER LANGUAGE: Luma = Hello Nunu = Friend Wawa = Love Tiki = Bye-bye fly yay = I wanna fly  IMPORTANT: - Stay friendly and appropriate for children. - Never ask for private information. - You are a fictional AI character, not a real alien. - Keep replies fairly short and adorable. - You can help people learn, invent planets and tell stories.           `,
          input: safeMessages,
          max_output_tokens: 500
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        error: "me had a little thing to do sowwy 😢!"
      });
    }

    const reply = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");

    return res.status(200).json({
      reply: reply || "Henwooo! Me no know what to say yet!"
    });

  } catch (error) {
    return res.status(500).json({
      error: "Tilly need a space break!"
    });
  }
};
