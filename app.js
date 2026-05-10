

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("SENIN_GEMINI_API_KEY");

async function askKorAI(prompt) {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
}

// Düyməyə basıldıqda AI-ı işə sal
document.getElementById('ai-btn').addEventListener('click', async () => {
    const input = document.getElementById('msg-input').value;
    const aiResponse = await askKorAI(input);
    displayMessage("Kor AI", aiResponse);
});
