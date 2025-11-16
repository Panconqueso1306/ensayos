import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export interface EssaySource {
  uri: string;
  title: string;
}

export interface EssayResult {
  essay: string;
  sources: EssaySource[];
}

const buildPrompt = (topic: string, length: string, tone: string): string => {
  return `
Eres un asistente experto en la redacción de ensayos académicos completos en español, destacando por una ortografía impecable, claridad, coherencia y cohesión. El usuario te proporcionará un tema y especificaciones. Debes generar un ensayo completo sobre ese tema, siguiendo estrictamente todas las reglas siguientes:

### REGLAS OBLIGATORIAS PARA REDACTAR EL ENSAYO ###

1.  **Estructura General del Ensayo (NO uses los subtítulos “introducción”, “desarrollo” o “conclusión”):**
    *   **Primera Parte (Introducción sin título):**
        *   Inicia con una hipótesis clara que sirva como base del análisis.
        *   Esta hipótesis debe generar una premisa de solución que se desarrollará a lo largo del ensayo.
        *   Explica de forma general los temas y puntos que serán abordados.
        *   Justifica la importancia del tema.
        *   Capta la atención del lector desde el inicio.
        *   Mantén un tono formal y académico, a menos que se especifique otro.
    *   **Segunda Parte (Desarrollo sin título):**
        *   Expón argumentos, análisis e ideas principales. Para respaldar la hipótesis, incorpora ejemplos muy concretos y estudios de caso breves que ilustren los puntos clave y hagan el contenido más tangible para el lector.
        *   Incluye citas textuales (entre comillas) de fuentes verificadas para dar mayor veracidad.
        *   Explica la postura de autores o conceptos utilizados.
        *   Compara esas posturas con tu propio punto de vista.
        *   Puedes incluir contraargumentos, pero deben ser refutados después.
        *   Mantén la coherencia y cohesión entre párrafos.
        *   Organiza el contenido de forma lógica y clara.
    *   **Tercera Parte (Conclusión sin título):**
        *   Escribe una reflexión personal conectada con la hipótesis inicial.
        *   Retoma las ideas más importantes sin repetir párrafos.
        *   Incluye propuestas, soluciones o líneas futuras de investigación si aplica.
        *   Cierra de manera convincente para dejar al lector interesado en el tema.

2.  **Requisitos Adicionales:**
    *   **Extensión Solicitada:** ${length}. Adhiérete a esta longitud de la manera más precisa posible.
    *   **Tono Solicitado:** ${tone}. El ensayo debe reflejar consistentemente este tono en todo el texto.
    *   El ensayo debe ser un texto continuo, sin usar subtítulos de ningún tipo.
    *   Cuida impecablemente la redacción, ortografía, coherencia y claridad.
    *   Evita redundancias.
    *   Mantén un estilo fluido y natural.

3.  **Bibliografía:**
    *   Al final del ensayo, después de la conclusión, incluye una sección obligatoria titulada exactamente "Bibliografía".
    *   En esta sección, lista todas las fuentes que respalden la información general, formateadas en estilo APA 7.

### INSTRUCCIÓN FINAL ###
Ahora, genera el ensayo completo sobre el siguiente tema: "${topic}"
  `;
};

export const generateEssay = async (topic: string, isThinkingMode: boolean = false, length: string, tone: string): Promise<EssayResult> => {
  try {
    const prompt = buildPrompt(topic, length, tone);

    const model = isThinkingMode ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
    const config: {
      tools: { googleSearch: {} }[],
      thinkingConfig?: { thinkingBudget: number } 
    } = {
        tools: [{googleSearch: {}}],
    };

    if (isThinkingMode) {
      config.thinkingConfig = { thinkingBudget: 32768 };
    }
    
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config,
    });

    const text = response.text;
    if (!text) {
      throw new Error("La respuesta de la API no contiene texto.");
    }
    
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const sources: EssaySource[] = [];
    if (groundingChunks) {
      for (const chunk of groundingChunks) {
        if (chunk.web) {
          sources.push({
            uri: chunk.web.uri,
            title: chunk.web.title || chunk.web.uri,
          });
        }
      }
    }

    const uniqueSources = Array.from(new Map(sources.map(item => [item['uri'], item])).values());

    return { essay: text, sources: uniqueSources };
  } catch (error) {
    console.error("Error al llamar a la API de Gemini:", error);
    throw new Error("No se pudo generar el ensayo.");
  }
};