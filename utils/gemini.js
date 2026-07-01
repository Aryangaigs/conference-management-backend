const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const generateEmail = async (objective, audience, cta) => {

    const prompt = `
Generate a marketing email.

Objective:
${objective}

Audience:
${audience}

CTA:
${cta}

Return ONLY JSON:

{
"subject":"",
"previewText":"",
"emailContent":"",
"ctaSuggestion":""
}
`;

    const response = await ai.models.generateContent({

        model: "gemini-2.5-flash",

        contents: prompt

    });

    return response.text;

}

module.exports = {
    generateEmail
};