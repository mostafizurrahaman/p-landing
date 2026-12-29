/**
 * Scrambles every API response between our proxy and the browser, so the network tab
 * shows neither the data nor its shape. This is a curtain, not a lock: the key ships in
 * the browser code, so anyone determined can read it. It protects no secrets.
 * Needs Web Crypto, which browsers offer on https and localhost only.
 */
const PHRASE = "prostuti-question-payload-v1";

let cached: Promise<CryptoKey> | undefined;
const key = () =>
  (cached ??= crypto.subtle
    .digest("SHA-256", new TextEncoder().encode(PHRASE))
    .then((raw) => crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"])));

const toBase64 = (bytes: Uint8Array) => {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
};
const fromBase64 = (text: string) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

/** Encrypted bytes do not compress, so the text is compressed before sealing. */
const pipe = (data: BlobPart, through: CompressionStream | DecompressionStream) =>
  new Response(new Blob([data]).stream().pipeThrough(through)).arrayBuffer();

export async function seal(json: string): Promise<{ enc: string }> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(), await pipe(json, new CompressionStream("gzip")));
  const out = new Uint8Array(iv.length + data.byteLength);
  out.set(iv);
  out.set(new Uint8Array(data), iv.length);
  return { enc: toBase64(out) };
}

export const isSealed = (value: unknown): value is { enc: string } =>
  typeof (value as { enc?: unknown } | null)?.enc === "string";

export async function open({ enc }: { enc: string }): Promise<unknown> {
  const bytes = fromBase64(enc);
  const data = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: bytes.subarray(0, 12) },
    await key(),
    bytes.subarray(12),
  );
  return JSON.parse(new TextDecoder().decode(await pipe(data, new DecompressionStream("gzip"))));
}
