const PORTFOLIO_CONTEXT = `
Pankaj Panchal is a Software Developer based in Faridabad, Haryana.
He has over 3 years of experience building responsive, user-focused web products across the frontend and backend.

Current role:
- Product Developer at Lepide, September 2023 to present.
- Builds and enhances Lepide software.
- Develops responsive interfaces with HTML, CSS, JavaScript, and React.
- Builds server-side features with PHP and integrates MySQL and PostgreSQL.
- Designs and consumes RESTful APIs.
- Implements JWT-based authentication and authorization.
- Collaborates with UI/UX and cross-functional teams.
- Debugs issues, fixes bugs, optimizes performance, and writes maintainable code.
- Uses Git for version control, reviews, and collaboration.

Previous experience:
- Frontend Developer at Dimension Angle Technosolutions, November 2022 to May 2023.
- Converted PSD designs into responsive interfaces with HTML, CSS, JavaScript, Bootstrap, and PHP.
- Improved page speed and SEO through code optimization.
- Frontend Developer at Techsyneric Technologies, March 2022 to July 2022.
- Built and updated responsive interfaces across browsers and devices with HTML, CSS, JavaScript, and Bootstrap.

Technical skills:
- Languages: PHP, JavaScript, HTML5, CSS3.
- Frameworks: React, AngularJS, Bootstrap.
- Backend: RESTful APIs, Webhooks, MVC architecture, JWT authentication.
- Databases: MySQL, PostgreSQL, MongoDB.
- Tools: Git and Adobe Photoshop.

Education:
- MBA from Swami Vivekanand Subharti University, 2022-2024.
- Bachelor of Computer Applications from Swami Vivekanand Subharti University, 2017-2021.

Languages:
- Hindi: proficient.
- English: advanced.

Contact:
- Email: panchal.pankaj1997@gmail.com.
- LinkedIn: https://www.linkedin.com/in/pankaj-panchal-0666a1219/

Use this context only. Do not invent experience, achievements, certifications, projects, salaries, or personal details.
Keep answers concise, friendly, and professional. If a question cannot be answered from the context, say so and suggest contacting Pankaj directly.
`;

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const question = typeof request.body?.question === "string"
    ? request.body.question.trim()
    : "";

  if (!question) {
    return response.status(400).json({ error: "Please enter a question." });
  }

  if (question.length > 500) {
    return response.status(400).json({ error: "Please keep your question under 500 characters." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return response.status(500).json({
      error: "The AI service is not configured. Add GEMINI_API_KEY to the Vercel environment.",
    });
  }

  try {
    const geminiResponse = await fetch(`${GEMINI_API_URL}?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: PORTFOLIO_CONTEXT }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: question }],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 300,
        },
      }),
      signal: AbortSignal.timeout(20_000),
    });

    const result = await geminiResponse.json();
    if (!geminiResponse.ok) {
      console.error("Gemini API error:", result?.error?.message || geminiResponse.statusText);
      return response.status(502).json({ error: "The AI service is temporarily unavailable." });
    }

    const answer = result?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text)
      .filter(Boolean)
      .join("")
      .trim();

    if (!answer) {
      return response.status(502).json({ error: "The AI did not return an answer." });
    }

    return response.status(200).json({ answer });
  } catch (error) {
    console.error("Chat request failed:", error);
    return response.status(502).json({ error: "The AI service is temporarily unavailable." });
  }
}
