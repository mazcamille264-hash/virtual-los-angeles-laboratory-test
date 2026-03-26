import { GoogleGenAI } from "@google/genai";

async function generateEquipmentImages() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const equipment = [
    { key: 'drum', prompt: 'Ultra-realistic professional photography of a Los Angeles abrasion testing machine in a clean civil engineering laboratory. The machine features a large, heavy-duty rotating steel drum mounted on a sturdy frame. High resolution, 4K, natural lighting, sharp focus, realistic metal textures, neutral background.' },
    { key: 'balls', prompt: 'Ultra-realistic professional photography of a set of polished steel abrasive balls used for Los Angeles abrasion tests. The spheres are perfectly round, reflecting the laboratory environment. High resolution, 4K, natural lighting, sharp focus, realistic steel textures, neutral background.' },
    { key: 'sieves', prompt: 'Ultra-realistic professional photography of a stack of laboratory sieves with different mesh sizes. The sieves are made of stainless steel with precise wire mesh. High resolution, 4K, natural lighting, sharp focus, realistic metal textures, neutral background.' },
    { key: 'sieve16', prompt: 'Ultra-realistic professional photography of a 1.6 mm laboratory sieve used for aggregate testing. Close-up on the fine stainless steel mesh. High resolution, 4K, natural lighting, sharp focus, realistic metal textures, neutral background.' },
    { key: 'oven', prompt: 'Ultra-realistic professional photography of an industrial laboratory drying oven. The oven is made of stainless steel with a digital temperature display showing 105°C. High resolution, 4K, natural lighting, sharp focus, realistic metal textures, neutral background.' },
    { key: 'scale', prompt: 'Ultra-realistic professional photography of a precision laboratory digital weighing scale. The scale has a clear glass draft shield and a digital display. High resolution, 4K, natural lighting, sharp focus, realistic materials, neutral background.' },
    { key: 'tray', prompt: 'Ultra-realistic professional photography of a stainless steel aggregate sample tray and a metal container. High resolution, 4K, natural lighting, sharp focus, realistic metal textures, neutral background.' },
    { key: 'aggregates', prompt: 'Ultra-realistic professional photography of crushed stone aggregate samples of different grain sizes arranged neatly. High resolution, 4K, natural lighting, sharp focus, realistic stone textures, neutral background.' }
  ];

  const results: Record<string, string> = {};

  for (const item of equipment) {
    console.log(`Generating ${item.key}...`);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [{ text: item.prompt }]
        },
        config: {
          imageConfig: {
            imageSize: '1K',
            aspectRatio: '4:3'
          }
        }
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          results[item.key] = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }
    } catch (error) {
      console.error(`Error generating ${item.key}:`, error);
    }
  }

  console.log('Generation complete.');
  // In a real scenario, we'd write this to a file.
  // Since I am the agent, I will execute this logic via tool calls.
}
