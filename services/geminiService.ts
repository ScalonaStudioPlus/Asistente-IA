import { GoogleGenAI, Type, Modality } from '@google/genai';
import type { UploadedFile, OutfitResponse } from '../types';

// According to the guidelines, the API key must be obtained from process.env.API_KEY
// The '!' tells TypeScript that we are sure this environment variable will be present.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

/**
 * Helper function to convert a File object to the format required by the Gemini API.
 * @param file The file to convert.
 * @returns A promise that resolves to an object with inlineData for the Gemini API.
 */
async function fileToGenerativePart(file: File) {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
}

// Defines the JSON schema for the outfit recommendation response.
// This ensures the AI returns data in a structured and predictable format.
const outfitResponseSchema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "Un título creativo y atractivo para el atuendo." },
      occasion: { type: Type.STRING, description: "La ocasión para la que se recomienda el atuendo." },
      recommended_outfit: {
        type: Type.ARRAY,
        description: "Una lista de las prendas que componen el atuendo recomendado.",
        items: { type: Type.STRING },
      },
      recommended_filenames: {
        type: Type.ARRAY,
        description: "Una lista de los nombres de archivo exactos de las imágenes de las prendas recomendadas.",
        items: { type: Type.STRING },
      },
      why_it_works: { type: Type.STRING, description: "Una explicación detallada de por qué la combinación de prendas funciona bien para la ocasión." },
      suggestions_title: { type: Type.STRING, description: "Un título para la sección de sugerencias, como 'Completa tu look'." },
      suggestions: {
        type: Type.ARRAY,
        description: "Una lista de sugerencias de accesorios o prendas adicionales para complementar el atuendo.",
        items: {
          type: Type.OBJECT,
          properties: {
            item: { type: Type.STRING, description: "El accesorio o prenda sugerida (ej. 'Zapatos de tacón negros')." },
            reason: { type: Type.STRING, description: "La razón por la que el artículo sugerido complementa el atuendo." },
          },
          required: ['item', 'reason'],
        },
      },
    },
    required: [
      'title', 
      'occasion', 
      'recommended_outfit', 
      'recommended_filenames', 
      'why_it_works', 
      'suggestions_title', 
      'suggestions'
    ],
};

/**
 * Generates an outfit recommendation based on uploaded clothing items and an occasion.
 * @param uploadedFiles An array of user-uploaded clothing images.
 * @param selectedOccasion The occasion for the outfit.
 * @returns A promise that resolves to an OutfitResponse object.
 */
export const generateOutfit = async (
  uploadedFiles: UploadedFile[],
  selectedOccasion: string
): Promise<OutfitResponse> => {
  // Using a powerful model for complex reasoning and fashion advice.
  const model = 'gemini-2.5-pro';

  const imageParts = await Promise.all(
    uploadedFiles.map(f => fileToGenerativePart(f.file))
  );

  const fileNames = uploadedFiles.map(f => f.file.name);

  const prompt = `Eres un estilista de moda personal. Analiza las siguientes prendas de vestir proporcionadas como imágenes. El usuario quiere crear un atuendo para la ocasión: "${selectedOccasion}". Los nombres de archivo disponibles son: ${fileNames.join(', ')}.

Tu tarea es:
1. Elegir la mejor combinación de prendas para formar un atuendo elegante y apropiado.
2. Proporcionar un título creativo para el atuendo.
3. Enumerar las prendas del atuendo.
4. MUY IMPORTANTE: Devolver una lista con los nombres de archivo exactos de las imágenes que elegiste para el atuendo en el campo 'recommended_filenames'.
5. Explicar por qué la combinación elegida funciona bien para la ocasión especificada.
6. Sugerir 2-3 artículos adicionales (como accesorios, zapatos o un abrigo) que complementarían el atuendo y explicar por qué.

Por favor, proporciona la salida en formato JSON estructurado según el esquema proporcionado. No incluyas ninguna explicación fuera del JSON.`;
  
  const textPart = { text: prompt };
  
  const response = await ai.models.generateContent({
    model,
    contents: { parts: [textPart, ...imageParts] },
    config: {
        responseMimeType: "application/json",
        responseSchema: outfitResponseSchema,
    }
  });

  // Extract the text and parse it as JSON.
  const jsonString = response.text.trim();
  try {
    return JSON.parse(jsonString) as OutfitResponse;
  } catch (e) {
    console.error("Failed to parse JSON response:", jsonString);
    throw new Error("La respuesta de la IA no tenía el formato esperado.");
  }
};

/**
 * Generates an image of a collectible figure based on a reference image and clothing.
 * The style is hardcoded to be realistic and on a desk.
 * @param referenceImage The user's reference photo.
 * @param recommendedImages The clothing items for the figure to wear.
 * @returns A promise that resolves to a base64 encoded string of the generated image.
 */
export const generateCollectibleFigure = async (
    referenceImage: UploadedFile,
    recommendedImages: UploadedFile[],
): Promise<string> => {
    const model = 'gemini-2.5-flash-image';

    const referenceImagePart = await fileToGenerativePart(referenceImage.file);
    const clothingParts = await Promise.all(
        recommendedImages.map(f => fileToGenerativePart(f.file))
    );

    const prompt = `Actúa como un director de arte conceptual para una empresa de figuras coleccionables de alta gama.

TAREA: Crear una pieza de arte conceptual para una nueva figura de acción. La imagen final debe ser un render 3D fotorrealista de la figura, como si fuera una foto de producto para un catálogo.

MATERIALES DE INSPIRACIÓN PROPORCIONADOS:
- IMAGEN 1 (Referencia de Personaje): Úsala como inspiración principal para el concepto general del rostro, la expresión y el peinado del personaje FICTICIO. NO es una solicitud para crear un retrato o una copia; es una guía de estilo para una representación artística.
- IMÁGENES 2 en adelante (Activos de Atuendo): Son los elementos de vestuario que el personaje debe llevar. Intégralos en un atuendo coherente y con estilo.

REQUISITOS ESTRICTOS PARA LA IMAGEN FINAL:
1.  **Formato**: Un render 3D fotorrealista de alta calidad. Debe parecer una figura física de plástico/resina, no una persona real. Presta atención a la iluminación de estudio, reflejos sutiles en la superficie y texturas de los materiales.
2.  **Sujeto**: Una única figura coleccionable.
3.  **Escena**: La figura debe estar de pie sobre un **escritorio de madera o metal minimalista**. El fondo debe ser simple y desenfocado para resaltar la figura.
4.  **Composición**: Vista completa de la figura, en una pose dinámica pero estable.
5.  **PROHIBICIONES**:
    -   Absolutamente NINGÚN texto, marca o logotipo.
    -   NO incluir cajas, empaques o accesorios que no sean la propia ropa.
    -   No debe parecer una foto editada de una persona real. El resultado debe ser inequívocamente una figura de juguete/coleccionable.

Tu objetivo es producir una imagen de producto atractiva y profesional que cumpla con todos estos requisitos.`;

    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
        model,
        contents: { parts: [textPart, referenceImagePart, ...clothingParts] },
        config: {
            responseModalities: [Modality.IMAGE],
        }
    });

    const firstPart = response.candidates?.[0]?.content?.parts?.[0];
    if (firstPart && firstPart.inlineData) {
        return firstPart.inlineData.data;
    }
    
    throw new Error("No se pudo generar la imagen de la figura coleccionable o la respuesta fue bloqueada.");
};