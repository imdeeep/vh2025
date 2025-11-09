export async function POST(req: Request) {
  try {
    const { goal, skillLevel } = await req.json()

    const API_KEY = "YOUR_API_KEY_HERE"

    const prompt = `
You are an expert learning path designer. Generate a detailed learning roadmap in JSON format.
Return ONLY valid JSON with no markdown.

Create a learning roadmap for: ${goal}
Current skill level: ${skillLevel}
Include 4 to 6 progressive skills.
`

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=AIzaSyD1dgA5Z7ej7CDPf-AejOaemTrBG8VZKck",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }]
            }
          ]
        })
      }
    )

    const data = await response.json()

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || ""
    const roadmap = JSON.parse(text)

    return Response.json(roadmap)
  } catch (err) {
    console.error(err)
    return Response.json({ error: "Failed" }, { status: 500 })
  }
}
