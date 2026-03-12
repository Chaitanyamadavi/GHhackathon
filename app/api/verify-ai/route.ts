export async function POST(req: Request) {
  try {
    const { image } = await req.json();

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "GreenWasteAI"
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.2-11b-vision-instruct",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Look at this image and check if the waste is properly segregated into plastic and organic waste. Reply ONLY YES or NO."
              },
              {
                type: "image_url",
                image_url: { url: image }
              }
            ]
          }
        ]
      })
    });

    const data = await response.json();

    const answer = data?.choices?.[0]?.message?.content || "";

    return Response.json({
      verified: answer.toUpperCase().includes("YES")
    });

  } catch (error) {
    return Response.json({
      verified: false,
      error: "AI verification failed"
    });
  }
}