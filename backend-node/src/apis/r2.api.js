/**
 * Cloudflare R2 storage adapter.
 * Reports unconfigured status in development until R2 credentials are provided.
 */
export function isR2Configured() {
  return Boolean(
    process.env.R2_ACCOUNT_ID &&
      process.env.R2_ACCESS_KEY_ID &&
      process.env.R2_SECRET_ACCESS_KEY &&
      process.env.R2_BUCKET_NAME
  );
}

export async function createUploadMetadata({ key, contentType }) {
  if (!isR2Configured()) {
    return {
      configured: false,
      key,
      contentType,
      message: 'Cloudflare R2 is not configured. Set R2_* environment variables.',
    };
  }
  return {
    configured: true,
    key,
    contentType,
    bucket: process.env.R2_BUCKET_NAME,
  };
}
