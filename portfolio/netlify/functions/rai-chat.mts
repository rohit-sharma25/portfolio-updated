import type { Context } from '@netlify/functions';

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MAX_MESSAGE_LENGTH = 1000;
const TIMEOUT_MS = 15000;

interface RequestBody {
  message?: string;
  context?: string;
  systemPrompt?: string;
}

export default async (req: Request, context: Context) => {
  // CORS headers for same-origin requests
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers }
    );
  }

  // Check API key exists
  if (!GROQ_API_KEY) {
    console.error('GROQ_API_KEY environment variable is not set');
    return new Response(
      JSON.stringify({ error: 'AI service is not configured' }),
      { status: 500, headers }
    );
  }

  // Parse and validate request body
  let body: RequestBody;
  try {
    body = await req.json();
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid request body' }),
      { status: 400, headers }
    );
  }

  const { message, context: userContext, systemPrompt } = body;

  // Validate message
  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return new Response(
      JSON.stringify({ error: 'Message is required' }),
      { status: 400, headers }
    );
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return new Response(
      JSON.stringify({ error: `Message too long. Maximum ${MAX_MESSAGE_LENGTH} characters.` }),
      { status: 400, headers }
    );
  }

  // Build messages array
  const messages: { role: string; content: string }[] = [];

  if (systemPrompt && typeof systemPrompt === 'string') {
    messages.push({ role: 'system', content: systemPrompt });
  }

  if (userContext && typeof userContext === 'string') {
    messages.push({ role: 'assistant', content: `The user is currently viewing the "${userContext}" section of the portfolio.` });
  }

  messages.push({ role: 'user', content: message.trim() });

  // Call Groq API with timeout
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages,
        model: 'llama-3.1-8b-instant',
        temperature: 0.7,
        max_tokens: 512,
        top_p: 1,
        stream: false,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    // Handle HTTP errors
    if (!response.ok) {
      const errorBody = await response.text().catch(() => '');
      console.error(`Groq API error: ${response.status} - ${errorBody}`);

      // Map status codes to user-friendly messages
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit reached. Please try again in a moment.' }),
          { status: 429, headers }
        );
      }

      if (response.status === 401 || response.status === 403) {
        return new Response(
          JSON.stringify({ error: 'AI service authentication error.' }),
          { status: 502, headers }
        );
      }

      return new Response(
        JSON.stringify({ error: 'AI service is temporarily unavailable.' }),
        { status: 502, headers }
      );
    }

    const data = await response.json();

    // Validate response structure
    const text = data?.choices?.[0]?.message?.content?.trim();
    if (!text) {
      return new Response(
        JSON.stringify({ error: 'Empty response from AI service.' }),
        { status: 502, headers }
      );
    }

    return new Response(
      JSON.stringify({ text }),
      { status: 200, headers }
    );

  } catch (error: any) {
    if (error.name === 'AbortError') {
      return new Response(
        JSON.stringify({ error: 'AI service timed out. Please try again.' }),
        { status: 504, headers }
      );
    }

    console.error('Groq API call failed:', error.message);
    return new Response(
      JSON.stringify({ error: 'AI service is temporarily unavailable.' }),
      { status: 502, headers }
    );
  }
};

export const config = {
  path: '/api/rai-chat',
  method: 'POST',
};
