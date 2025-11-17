import { GoogleGenerativeAI } from "@google/generative-ai";

function buildPrompt(data) {
  return `
You are a clinical decision support assistant. 
Generate a structured JSON object ONLY — no explanations, no code blocks, no markdown.

STRICT FORMAT (must follow exactly):

{
  "diagnosis": "string",
  "confidence": number,
  "generatedAt": "ISO timestamp",
  "warnings": ["list of warning strings"],
  "medications": [
    {
      "name": "string",
      "dosage": "string",
      "duration": "string",
      "instructions": "string",
      "sideEffects": "string",
      "contraindications": "string"
    }
  ],
  "lifestyle": [
    {
      "category": "string",
      "recommendations": ["list of strings"]
    }
  ],
  "labTests": ["list of strings"],
  "followUp": [
    {
      "timing": "string",
      "purpose": "string"
    }
  ]
}

Rules:
- DO NOT wrap output in \`\`\` or any code block.
- DO NOT include extra commentary or text outside the JSON.
- Output MUST be valid JSON.
- Convert long paragraphs into bullet lists.
- Split warnings, lifestyle, and meds into structured fields.

Patient data:
${JSON.stringify(data, null, 2)}
  `;
}

export const quickTreatment = async (req, res) => {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const {
      patientId,
      chiefComplaint,
      symptoms,
      vitalSigns,
      physicalExamination,
      diagnosis,
      additionalNotes,
    } = req.body;

    const prompt = buildPrompt({
      patientId,
      chiefComplaint,
      symptoms,
      vitalSigns,
      physicalExamination,
      diagnosis,
      additionalNotes,
    });

    const response = await model.generateContent(prompt);

    // Raw text from Gemini
    const rawText = response.response.text();

    // 🔥 Clean markdown or accidental code fences
    const cleanText = rawText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    let parsed;
    try {
      parsed = JSON.parse(cleanText);
    } catch (err) {
      console.log("\n❌ JSON Parse Failed");
      console.log("AI Raw Output:\n", rawText);
      console.log("\nCleaned Output:\n", cleanText);
      throw new Error("Gemini returned invalid JSON");
    }

    return res.status(200).json({
      success: true,
      treatmentPlan: parsed,
      generatedAt: new Date().toISOString(),
    });

  } catch (error) {
    console.error("Gemini Error:", error);

    return res.status(500).json({
      success: false,
      message: "AI treatment generation failed",
      error: error.message,
    });
  }
};
