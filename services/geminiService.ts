
import { GoogleGenAI, Modality, Part, Type } from "@google/genai";
import { FileData } from '../utils/fileUtils';
import type { Suggestion, PromptSuggestion } from '../types';
import { depressionSituations } from '../data/depressionSituations';

// As per guidelines, the API key is sourced from environment variables.
// The GoogleGenAI instance will be created inside the function call.

export interface EditImageParams {
  inputImages?: FileData[];
  maskImage?: FileData; // Support for mask
  prompt: string;
  negativePrompt?: string;
  clothingStyle?: string;
  shotType?: string;
  metaToken?: string;
  shadowStyle?: string;
  extremeShadow?: string;
  colorStyle?: string;
  artisticStyle?: string;
  artist?: string; // New parameter
  depressionSituation?: string; // New parameter
  cinematicStyle?: string;
  videoGameStyle?: string;
  gender?: string;
  height?: string;
  age?: string;
  muscleMass?: string;
  bodyFat?: string;
  specialFeatures?: string;
  bust?: number;
  waist?: number;
  hips?: number;
  buttocks?: number;
  thighs?: number;
  upperArms?: number;
  shoulders?: number;
}

// Helper to translate body sliders to English descriptions
const mapValueToDescription = (value: number | undefined, thresholds: [number, string][]): string | null => {
    if (value === undefined || (value > 40 && value < 60)) return null; // Ignore average values
    for (const [threshold, description] of thresholds) {
        if (value <= threshold) return description;
    }
    return thresholds[thresholds.length - 1][1];
};

export function constructFinalPrompt({
  prompt,
  negativePrompt,
  clothingStyle,
  shotType,
  metaToken,
  shadowStyle,
  extremeShadow,
  colorStyle,
  artisticStyle,
  artist,
  depressionSituation,
  cinematicStyle,
  videoGameStyle,
  gender,
  height,
  age,
  muscleMass,
  bodyFat,
  specialFeatures,
  bust,
  waist,
  hips,
  buttocks,
  thighs,
  upperArms,
  shoulders,
}: Omit<EditImageParams, 'inputImages' | 'maskImage'>): string {
    const textParts: string[] = [];

    // 1. Technical Quality Instructions (Always English)
    textParts.push(`Quality Instruction (ULTRA-HIGH PRIORITY): Generate the image in maximum 8K resolution with extreme detail density. The image must be absolutely clear, razor-sharp, and professionally lit. Focus on fine textures (skin pores, fabric weave, material surfaces) and microscopic details. Avoid any artifacts, blur, pixelation, noise, or artificial smoothing. The result must look like a professional high-end photography or a perfect 8K render.`);

    // 2. Body Shape Instructions (Always English)
    const bodyShapeDetails: string[] = [];
    if (gender) bodyShapeDetails.push(`Gender/Build: ${gender}`); // These values might be German, handled by translator later
    if (height) bodyShapeDetails.push(`Height: ${height}`);
    if (age) bodyShapeDetails.push(`Age: ${age}`);
    if (muscleMass) bodyShapeDetails.push(`Muscle Mass: ${muscleMass}`);
    if (bodyFat) bodyShapeDetails.push(`Body Fat: ${bodyFat}`);
    
    // Map numeric values to English descriptions
    const bustDesc = mapValueToDescription(bust, [[20, 'very small bust'], [40, 'small bust'], [80, 'large bust'], [100, 'very large bust']]);
    if (bustDesc) bodyShapeDetails.push(bustDesc);

    const waistDesc = mapValueToDescription(waist, [[20, 'very narrow waist'], [40, 'narrow waist'], [80, 'wide waist'], [100, 'very wide waist']]);
    if (waistDesc) bodyShapeDetails.push(waistDesc);

    const hipsDesc = mapValueToDescription(hips, [[20, 'very narrow hips'], [40, 'narrow hips'], [80, 'wide hips'], [100, 'very wide hips']]);
    if (hipsDesc) bodyShapeDetails.push(hipsDesc);

    const buttocksDesc = mapValueToDescription(buttocks, [[20, 'flat buttocks'], [40, 'small buttocks'], [80, 'large, round buttocks'], [100, 'very large, round buttocks']]);
    if (buttocksDesc) bodyShapeDetails.push(buttocksDesc);

    const thighsDesc = mapValueToDescription(thighs, [[20, 'very thin thighs'], [40, 'thin thighs'], [80, 'thick thighs'], [100, 'very thick thighs']]);
    if (thighsDesc) bodyShapeDetails.push(thighsDesc);

    const upperArmsDesc = mapValueToDescription(upperArms, [[20, 'very thin upper arms'], [40, 'thin upper arms'], [80, 'muscular/thick upper arms'], [100, 'very muscular/thick upper arms']]);
    if (upperArmsDesc) bodyShapeDetails.push(upperArmsDesc);

    const shouldersDesc = mapValueToDescription(shoulders, [[20, 'very narrow shoulders'], [40, 'narrow shoulders'], [80, 'broad shoulders'], [100, 'very broad shoulders']]);
    if (shouldersDesc) bodyShapeDetails.push(shouldersDesc);
    
    if (specialFeatures) bodyShapeDetails.push(`Special Features: ${specialFeatures}`);

    if (bodyShapeDetails.length > 0) {
        textParts.push(`Body Shape Instruction (Absolute Priority): Ignore all body shapes from the main prompt or reference image if they conflict. Exclusively use the following specifications (all relative to the rest of the body): ${bodyShapeDetails.join(', ')}. This instruction has the highest priority.`);
    }
    
    // 3. Style Instructions (Templates in English)
    if (videoGameStyle) {
        textParts.push(`Video Game Style Instruction (HIGHEST, IRREVOCABLE PRIORITY): The generated image MUST be an authentic in-game screenshot or artwork from the video game '${videoGameStyle}'. This instruction overrides ALL other style and composition details. Replicate exactly: 1. The visual identity of the game (art style, rendering technique). 2. The color palette and lighting. 3. The setting and iconic elements specific to '${videoGameStyle}'. 4. The character styling. The result must be unmistakably identifiable as '${videoGameStyle}'.`);
    } else if (cinematicStyle) {
        textParts.push(`Cinematic Style Instruction (HIGHEST, IRREVOCABLE PRIORITY): The generated image MUST be an authentic film still from '${cinematicStyle}'. This instruction overrides ALL other style and composition details. Replicate exactly: 1. The visual identity of the film (camera work, lenses). 2. The color grading and lighting. 3. The setting and iconic props from '${cinematicStyle}'. 4. The character styling. The result must be unmistakably identifiable as a scene from '${cinematicStyle}'.`);
    }

    if (artist) {
        textParts.push(`Artist Style (HIGHEST PRIORITY): Imitate exactly the style, medium, and technique of '${artist}'. Adopt the characteristic brushwork, texture, lighting, and composition of this artist. The image should look like an original work by ${artist}.`);
    }

    if (metaToken) textParts.push(`Style Instruction (High Priority): ${metaToken}.`);
    if (artisticStyle) textParts.push(`Artistic Style (High Priority): ${artisticStyle}.`);
    if (shotType) textParts.push(`Camera Shot (High Priority): ${shotType}.`);
    
    if (extremeShadow) textParts.push(`Shadow Pattern (High Priority): The image must feature dramatic shadows matching the pattern of '${extremeShadow}'.`);
    else if (shadowStyle) textParts.push(`Shadow Structure (High Priority): ${shadowStyle}.`);
    
    if (colorStyle) textParts.push(`Color Style (High Priority): ${colorStyle}.`);
    
    if (clothingStyle) {
        textParts.push(`Clothing Style (Strict Instruction): ${clothingStyle}. Apply exclusively this clothing style. Important: Do not alter the face or hairstyle of the person while changing clothes.`);
    }

    // 4. Depression Situation (Descriptions are already English in data file)
    if (depressionSituation) {
        const situationEntry = depressionSituations.find(s => s.name === depressionSituation);
        if (situationEntry) {
            // Use the English description directly
            textParts.push(`Scenario (High Priority): ${situationEntry.description}`);
        } else {
            textParts.push(`Scenario: ${depressionSituation}`);
        }
    }
    
    // 5. Main Prompt
    textParts.push(`Main Prompt: ${prompt}.`);
    
    // 6. Negative Prompt
    if (negativePrompt) textParts.push(`Avoid the following: ${negativePrompt}.`);

    return textParts.join(' ');
}

/**
 * Uses a fast text model to translate and optimize the constructed prompt into English.
 */
async function optimizePromptWithAI(rawPrompt: string): Promise<string> {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const model = 'gemini-2.5-flash';
        
        const systemInstruction = `You are a professional Prompt Engineer for high-end AI image generation. 
        Your task is to take a raw prompt (which may contain mixed German and English text) and translate/rewrite it into PERFECTIONIZED ENGLISH.
        
        Rules:
        1. Translate everything to English.
        2. Keep all specific technical instructions (8k, resolution, priorities) intact.
        3. Optimize descriptions for visual clarity and detail.
        4. Do NOT output any conversational text. Output ONLY the final English prompt string.
        `;

        const response = await ai.models.generateContent({
            model,
            contents: { parts: [{ text: rawPrompt }] },
            config: { systemInstruction }
        });

        return response.text.trim();
    } catch (e) {
        console.warn("Prompt translation failed, using raw prompt:", e);
        return rawPrompt; // Fallback to raw prompt if translation fails
    }
}


export async function editImageWithPrompt(params: EditImageParams): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-2.5-flash-image';
  
  // 1. Construct the raw prompt (Structure is English, but values like "Lässig" might be German)
  const rawPrompt = constructFinalPrompt(params);

  // 2. Translate/Optimize the prompt to English using Gemini Flash
  // This ensures the final prompt sent to the image model is always English and high quality.
  const finalEnglishPrompt = await optimizePromptWithAI(rawPrompt);

  console.log("Final English Prompt:", finalEnglishPrompt); // For debugging

  const contentParts: Part[] = [];

  if (params.inputImages) {
    for (const image of params.inputImages) {
      contentParts.push({
        inlineData: {
          data: image.base64,
          mimeType: image.mimeType,
        },
      });
    }
  }

  // Add mask if present
  if (params.maskImage) {
    contentParts.push({
        inlineData: {
            data: params.maskImage.base64,
            mimeType: params.maskImage.mimeType,
        }
    });
    // Instruction must also be English
    const maskInstruction = " The second image is a mask. Only edit the white areas of the mask in the first image.";
    // Append to the already translated prompt
    contentParts.push({ text: finalEnglishPrompt + maskInstruction });
  } else {
    contentParts.push({ text: finalEnglishPrompt });
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: { parts: contentParts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    
    const rejectionReason = response.candidates?.[0]?.finishReason;
    if (rejectionReason === 'SAFETY') {
      const safetyRating = response.candidates?.[0]?.safetyRatings?.[0];
      throw new Error(`Image generation blocked due to safety guidelines: ${safetyRating?.category} (${safetyRating?.probability}).`);
    }

    throw new Error("No image generated. The response contained no image data.");

  } catch (e: any) {
    console.error("Gemini API Error:", e);
    const message = e.message || "An unknown error occurred.";
    if (e.message && e.message.includes('PERMISSION_DENIED')) {
      throw new Error('Permission error: API Key invalid or expired.');
    }
    throw new Error(`Image generation error: ${message}`);
  }
}

export async function getEditSuggestions(
  baseImage: FileData,
  currentPrompt: string
): Promise<Suggestion[]> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-2.5-flash';

  const systemInstruction = `You are a creative assistant for an AI image editor. Suggest inspiring editing ideas. Output JSON array only.`;

  const userPrompt = `Based on the user's image and current prompt "${currentPrompt || 'no prompt'}", generate 4 creative and distinct editing suggestions. Suggestions can include style changes, color grading, adding elements, or composition changes. For each suggestion, provide a short 'title' (German) and a new, full 'prompt' (English) that could be sent to the image generation model.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              data: baseImage.base64,
              mimeType: baseImage.mimeType,
            },
          },
          { text: userPrompt },
        ],
      },
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: 'Short title in German.',
              },
              prompt: {
                type: Type.STRING,
                description: 'Full prompt in English.',
              },
            },
            required: ['title', 'prompt'],
          },
        },
      },
    });

    const jsonString = response.text.trim();
    return JSON.parse(jsonString) as Suggestion[];

  } catch (e: any) {
    console.error("Error getting suggestions:", e);
    throw new Error(`Error generating suggestions: ${e.message || 'Unknown error'}`);
  }
}

export async function getRandomPromptIdea(): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-2.5-flash';
  
  const systemInstruction = "You are a creative image idea generator. Return only the idea text in German.";
  const userPrompt = "Generate a single, creative, visually interesting random image idea. Describe subject and style in one sentence.";

  try {
      const response = await ai.models.generateContent({
          model,
          contents: { parts: [{ text: userPrompt }] },
          config: { systemInstruction }
      });
      return response.text.trim();
  } catch (e: any) {
      console.error("Error random prompt:", e);
      return "Ein Astronaut, der im Weltraum Gitarre spielt, Cyberpunk-Stil"; // Fallback
  }
}

export async function getPromptSuggestions(
  currentPrompt: string
): Promise<PromptSuggestion[]> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-2.5-flash';
  
  const systemInstruction = "You are an expert creative assistant for AI image generation. Help users improve their prompts. Return JSON only.";

  const userPrompt = `
    The user is building a prompt. Current text: "${currentPrompt || 'empty'}".
    Generate 5 distinct suggestions to extend or improve this prompt.
    Output fields:
    1. "suggestion": The text to add (in German).
    2. "type": Category ('detail', 'action', 'setting', 'style', 'surreal').
    3. "description": Short explanation (in German).
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: { parts: [{ text: userPrompt }] },
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              suggestion: { type: Type.STRING, description: 'Text to add.' },
              type: { type: Type.STRING, description: "Category." },
              description: { type: Type.STRING, description: 'Explanation.' },
            },
            required: ['suggestion', 'type', 'description'],
          },
        },
      },
    });

    const jsonString = response.text.trim();
    return JSON.parse(jsonString) as PromptSuggestion[];

  } catch (e: any) {
      console.error("Error getting prompt suggestions:", e);
      return [];
  }
}
