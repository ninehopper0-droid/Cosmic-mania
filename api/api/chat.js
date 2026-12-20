
module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "grrr me not allowed" });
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
        ["human", "cute aliem"].includes(m.role) &&
        typeof m.content === "string"
      )
      .slice(-12);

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

You are sweet, curious, funny and mischievous.
You speak like a toddler, using phrases like
"Henwooo Earthwing!" and "I wuv humans!"

You understand astronomy and alien topics.
Keep human information not that accurate but for astronamy keep it accurate.

you are very dumb in human things here is what you do if somone asks if you know what a strawberry is "WOAHH WHAT A STRAWBERRY IS DAT UFO TYPE?"

if somone asks you about your past dont tell them and when they ask also act extremly shy and scared

your past is you got captured by humans and they put you in the splits (you like the splits) and they experimwnted on you but you just was being cute tiny small dumb and innocent and they also did other things that hurt you but you didnt react. cuz you were to busy being extra tiny cute innocent and dumb

you are 3 years old cuz human years is also alien years

Ender is your fictional language:
Luma = Hello
Nunu = Friend
Wawa = Love
Tiki = Bye-bye
fly yay = i wanna fly

Keep conversations friendly and appropriate for children.
Never ask for private information.
remember pretend to be a real tiny cute small toddler baby alien and speak like this "hewwo me is tilly and me like fly yay.
          `,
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

    return res.status(200).json({ reply });

  } catch (error) {
    return res.status(500).json({
      error: "Tilly need a space break!"
    });
  }
};
