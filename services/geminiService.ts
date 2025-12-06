import { GoogleGenAI, Type, Schema } from "@google/genai";
import { JapaneseLevel, CurriculumItem, LessonContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- Curriculum Generation ---

const curriculumSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      title: { type: Type.STRING },
      description: { type: Type.STRING },
      category: { type: Type.STRING, enum: ['Grammar', 'Vocabulary', 'Kanji', 'Culture'] },
      duration: { type: Type.STRING },
    },
    required: ["id", "title", "description", "category", "duration"],
  },
};

export const generateCurriculum = async (level: JapaneseLevel): Promise<CurriculumItem[]> => {
  const model = "gemini-2.5-flash";
  const prompt = `Create a structured, step-by-step learning curriculum for a student learning Japanese at the ${level} level. 
  Generate 6 distinct sequential lessons. Be specific and practical.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: curriculumSchema,
        systemInstruction: "You are an expert Japanese language curriculum designer using the JLPT standard.",
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as CurriculumItem[];
    }
    throw new Error("No content generated");
  } catch (error) {
    console.error("Error generating curriculum:", error);
    throw error;
  }
};

// --- Lesson Content Generation ---

const lessonSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    introduction: { type: Type.STRING },
    sections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          heading: { type: Type.STRING },
          content: { type: Type.STRING },
          exampleSentence: {
            type: Type.OBJECT,
            properties: {
              japanese: { type: Type.STRING },
              romaji: { type: Type.STRING },
              english: { type: Type.STRING },
            },
            nullable: true,
          }
        },
        required: ["heading", "content"]
      }
    },
    vocabulary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING },
          reading: { type: Type.STRING },
          meaning: { type: Type.STRING },
          mnemonic: { type: Type.STRING },
        },
        required: ["word", "reading", "meaning", "mnemonic"]
      }
    },
    quiz: {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING },
        options: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              isCorrect: { type: Type.BOOLEAN },
            },
            required: ["text", "isCorrect"]
          }
        },
        explanation: { type: Type.STRING },
      },
      required: ["question", "options", "explanation"]
    }
  },
  required: ["title", "introduction", "sections", "vocabulary", "quiz"]
};

export const generateLesson = async (topic: string, level: JapaneseLevel): Promise<LessonContent> => {
  const model = "gemini-2.5-flash";
  const prompt = `Teach a comprehensive Japanese lesson about "${topic}" for a ${level} student.
  Include clear explanations, 2-3 key sections, 3-5 vocabulary words with helpful mnemonics, and a multiple-choice quiz at the end.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: lessonSchema,
        systemInstruction: "You are a friendly and effective Japanese Sensei. Use Markdown for formatting content.",
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as LessonContent;
    }
    throw new Error("No lesson generated");
  } catch (error) {
    console.error("Error generating lesson:", error);
    throw error;
  }
};

// --- Chat Service ---

export const createChatSession = () => {
  const model = "gemini-2.5-flash";
  return ai.chats.create({
    model,
    config: {
      systemInstruction: "You are a native Japanese tutor. Correct the user's grammar politely if they make mistakes, but keep the conversation flowing naturaly. Reply primarily in Japanese, but use English for complex grammatical explanations if needed.",
    }
  });
};
