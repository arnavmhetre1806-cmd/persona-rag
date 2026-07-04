import { API_BASE_URL } from '@/constants';

interface ChatResponse {
  success: boolean;
  response: string;
  message?: string;
}

export async function sendChatMessage(
  sessionId: string,
  persona: string,
  message: string
): Promise<ChatResponse> {
  const res = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sessionId, persona, message }),
  });

  if (!res.ok) {
    try {
      const errorData = await res.json();
      if (errorData.message) {
        throw new Error(errorData.message);
      }
    } catch (e) {
      if (e instanceof Error && e.message !== 'Unexpected end of JSON input') {
        throw e;
      }
    }
    throw new Error(`Chat request failed with status ${res.status}`);
  }

  return res.json();
}
