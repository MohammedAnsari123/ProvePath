import { env } from '../config/env.js';

/**
 * Isolated client wrapper for Judge0 code execution.
 * Returns an explicit unconfigured status in development when JUDGE0_API_KEY is absent.
 */
export async function submitToJudge0({ sourceCode, languageId = 63, stdin = '' }) {
  if (!env.JUDGE0_API_KEY && env.NODE_ENV !== 'production') {
    return {
      configured: false,
      status: { id: 0, description: 'Unconfigured (Judge0 API key not set)' },
      stdout: '',
      stderr: 'Judge0 is not configured. Set JUDGE0_API_KEY in backend-node/.env to execute code.',
      time: null,
    };
  }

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

  const data = await response.json();
  return { configured: true, ...data };
}
