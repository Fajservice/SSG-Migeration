"use server";

import { Buffer } from "node:buffer";
import { timingSafeEqual } from "node:crypto";

export async function checkGalleryPassword(value) {
  const password = process.env.CLOUDFLARE_GALLERY_PASSWORD;
  if (!password || typeof value !== "string") return false;

  const expected = Buffer.from(password);
  const actual = Buffer.from(value);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
