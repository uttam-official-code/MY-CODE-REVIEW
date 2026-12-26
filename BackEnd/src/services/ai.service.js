const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_KEY);
const systemInstruction = `
  ...your existing instructions...
`;

const MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];

async function generateContent(prompt) {
  let lastError;

  for (const name of MODELS) {
    const model = genAI.getGenerativeModel({ model: name, systemInstruction });

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const result = await model.generateContent(prompt);
        return result.response.text();
      } catch (err) {
        if (err.status !== 503) throw err;
        lastError = err;
        console.warn(`${name} is busy (attempt ${attempt})`);
        if (attempt < 3)
          await new Promise((r) => setTimeout(r, attempt * 2000));
      }
    }
  }

  throw lastError;
}

module.exports = generateContent;
