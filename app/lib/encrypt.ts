/**
 * AES-256-CBC field-level encryption for sensitive contact form data.
 * Uses Node.js built-in `crypto` — no external packages needed.
 *
 * SETUP: Add a 32-character secret to your .env.local:
 *   ENCRYPTION_KEY=your-32-character-secret-here!!
 *
 * encrypt("hello") → "iv_hex:encrypted_hex"
 * decrypt("iv_hex:encrypted_hex") → "hello"
 */

import { createCipheriv, createDecipheriv, randomBytes } from "crypto";

const ALGORITHM = "aes-256-cbc";
const KEY_LENGTH = 32; // bytes → 256 bits

function getKey(): Buffer {
  const key = process.env.ENCRYPTION_KEY;
  if (!key) {
    throw new Error("ENCRYPTION_KEY is not set in environment variables.");
  }
  if (Buffer.byteLength(key, "utf8") < KEY_LENGTH) {
    throw new Error(
      `ENCRYPTION_KEY must be at least ${KEY_LENGTH} characters long.`
    );
  }
  // Take exactly 32 bytes
  return Buffer.from(key.slice(0, KEY_LENGTH), "utf8");
}

/**
 * Encrypts a plain text string.
 * Returns "ivHex:encryptedHex" — both IV and ciphertext are stored together
 * so decryption is self-contained.
 */
export function encrypt(plaintext: string): string {
  const key = getKey();
  const iv = randomBytes(16); // fresh random IV for every encryption
  const cipher = createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([
    cipher.update(plaintext, "utf8"),
    cipher.final(),
  ]);
  return `${iv.toString("hex")}:${encrypted.toString("hex")}`;
}

/**
 * Decrypts a string previously encrypted with encrypt().
 * Accepts "ivHex:encryptedHex" format.
 */
export function decrypt(ciphertext: string): string {
  const [ivHex, encryptedHex] = ciphertext.split(":");
  if (!ivHex || !encryptedHex) {
    throw new Error("Invalid ciphertext format — expected 'iv:encrypted'.");
  }
  const key = getKey();
  const iv = Buffer.from(ivHex, "hex");
  const encrypted = Buffer.from(encryptedHex, "hex");
  const decipher = createDecipheriv(ALGORITHM, key, iv);
  const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
  return decrypted.toString("utf8");
}
