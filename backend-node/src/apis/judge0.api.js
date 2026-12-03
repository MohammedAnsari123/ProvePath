import { env } from '../config/env.js';

/**
 * Isolated client wrapper for Judge0 code execution.
 */
export async function submitToJudge0({ sourceCode, languageId, stdin = '' }) {
  const response = await fetch(`${env.JUDGE0_API_URL}/submissions?base64_encoded=false&wait=true`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(env.JUDGE0_API_KEY ? { 'X-RapidAPI-Key': env.JUDGE0_API_KEY } : {}),
    },
    body: JSON.stringify({
      source_code: sourceCode,
      language_id: languageId,
      stdin,
    }),
  });

  if (!response.ok) {
    throw new Error(`Judge0 request failed with status ${response.status}`);
  }

  return response.json();
}
