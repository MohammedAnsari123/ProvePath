import { env } from '../config/env.js';

/**
 * Client wrapper for the isolated Python FastAPI AI microservice.
 */
export async function requestAIExplanation(payload) {
  const response = await fetch(`${env.AI_SERVICE_URL}/api/v1/explanations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Internal-Service-Key': env.AI_SERVICE_INTERNAL_KEY,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`AI service request failed with status ${response.status}`);
  }

  return response.json();
}
