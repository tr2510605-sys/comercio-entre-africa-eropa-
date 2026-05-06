import { GoogleGenAI } from "@google/genai";

// Secure initialization - using lazy loading as per guidelines
let ai: any = null;

export function getGemini() {
  if (!ai) {
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY no configurado");
    }
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
  }
  return ai;
}

export async function matchBusinessPartners(profile: string, goal: string) {
  const model = "gemini-3-flash-preview";
  const gemini = getGemini();
  
  const prompt = `Actúa como un experto en comercio internacional entre África y Europa.
  Perfil del empresario: ${profile}
  Objetivo: ${goal}
  
  Basado en esto, genera:
  1. Una estrategia de entrada al mercado (África <-> Europa).
  2. Perfil ideal del socio comercial a buscar.
  3. 3 consejos clave sobre logística o regulaciones para este caso específico.
  
  Responde en formato JSON amigable para una interfaz web.`;

  try {
    const response = await gemini.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error en matchmaking:", error);
    return { error: "No se pudo generar la recomendación en este momento." };
  }
}
