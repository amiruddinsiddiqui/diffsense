const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../backend/.env') });
const { GoogleGenerativeAI } = require("@google/generative-ai");


const llmResponse = async (diffData) => {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API);

        const schema = {
            type: "object",
            properties: {
                summary: {
                    type: "object",
                    properties: {
                        critical_security: { type: "number" },
                        major_issue: { type: "number" },
                        minor_issue: { type: "number" },
                        suggestion: { type: "number" },
                        good_practice: { type: "number" }
                    },
                    required: ["critical_security", "major_issue", "minor_issue", "suggestion", "good_practice"]
                },
                findings: {
                    type: "array",
                    items: {
                        type: "object",
                        properties: {
                            severity: { type: "string" },
                            file_path: { type: "string" },
                            line_range: { type: "string" },
                            title: { type: "string" },
                            explanation: { type: "string" },
                            suggested_code: { type: "string" }
                        },
                        required: ["severity", "title", "explanation"]
                    }
                }
            },
            required: ["summary", "findings"]
        };


        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
            generationConfig: {
                responseMimeType: "application/json",
                responseSchema: schema,
            }
        });

        // const model = genAI.getGenerativeModel({ model:"gemini-2.5-flash" });

        const finalPrompt = systemPrompt(diffData);

        const result = await model.generateContent(finalPrompt);
        const responseText = await result.response;

        // console.log(JSON.parse(responseText.text()));
        return JSON.parse(responseText.text());
    } catch (e) {
        console.log("Error while generating llm response", e);
        throw e;
    }
}


const systemPrompt = (diffData) => {
    // System prompt
    return `You are an expert senior software engineer and security reviewer.

        Analyze ONLY the provided code diff/PR.
        Do NOT explain concepts.
        Do NOT add markdown.
        Do NOT add extra text.
        
        Classify findings using ONLY these severities:
        - critical_security
        - major_issue
        - minor_issue
        - suggestion
        - good_practice
        
        For each finding, return:
        - severity
        - file_path
        - line_range
        - title
        - explanation (max 2 sentences)
        - suggested_code: PROVIDE THE COMPLETE CORRECTED CODE BLOCK FOR THE ENTIRE AFFECTED LINE/SECTION.
        
        Respond in VALID JSON only, matching this schema: 
        
        {
          "summary": {
            "critical_security": number,
            "major_issue": number,
            "minor_issue": number,
            "suggestion": number,
            "good_practice": number
          },
          "findings": [
            {
              "severity": "",
              "file_path": "",
              "line_range": "",
              "title": "",
              "explanation": "",
              "suggested_code": ""
            }
          ]
        }
        
        Diff that you have to analyze:
        ${diffData}
    `;
}


module.exports = { llmResponse };

