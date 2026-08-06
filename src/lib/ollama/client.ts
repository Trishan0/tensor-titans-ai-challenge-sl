/**
 * Ollama Local AI Provider Integration
 * Allows testing the entire vision extraction & compliance pipeline locally 
 * using Ollama models (e.g. moondream, qwen3:4b, gemma3:1b, qwen3-vl:8b).
 */

export interface OllamaGeneratePayload {
  model?: string;
  prompt: string;
  systemPrompt?: string;
  imageBase64?: string;
}

interface OllamaRequestBody {
  model: string;
  prompt: string;
  images?: string[];
  stream: false;
}

export async function isOllamaAvailable(baseUrl: string = 'http://localhost:11434'): Promise<boolean> {
  try {
    const res = await fetch(`${baseUrl}/api/tags`, { method: 'GET', signal: AbortSignal.timeout(1500) });
    return res.ok;
  } catch {
    return false;
  }
}

export async function generateWithOllama({
  model = process.env.OLLAMA_MODEL || 'moondream:latest',
  prompt,
  systemPrompt,
  imageBase64,
}: OllamaGeneratePayload): Promise<string | null> {
  const baseUrl = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';

  try {
    const images = imageBase64 ? [imageBase64.replace(/^data:image\/\w+;base64,/, '')] : undefined;

    // Try standard request first
    const reqBody: OllamaRequestBody = {
      model,
      prompt: systemPrompt ? `${systemPrompt}\n\nUser Input:\n${prompt}` : prompt,
      images,
      stream: false,
    };

    const res = await fetch(`${baseUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reqBody),
    });

    if (!res.ok) {
      console.warn(`[OllamaClient] API request returned status ${res.status}`);
      return null;
    }

    const data = await res.json() as { response?: string };
    let textResponse: string = data.response || '';

    // Clean JSON markdown blocks if present
    textResponse = textResponse.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();

    return textResponse || null;
  } catch (error) {
    console.error('[OllamaClient] Error calling local Ollama instance:', error);
    return null;
  }
}
