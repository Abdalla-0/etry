export const BASE_URL =
  process.env.DOMAIN ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`);

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
];

export const APP_NAME = "Etry";

export const DEFAULT_LIMIT = 4;

export const SEARCH_DELAY = 500;
