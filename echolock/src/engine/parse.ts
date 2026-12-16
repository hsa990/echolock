import { EvidenceManifestV1, LIMITS } from '../schemas/evidence-v1';
import { decodeUtf8Strict, safeJsonParse, type Parsed } from './safe-json';

/** Parse and strictly validate one manifest. Never throws on untrusted input. */
export function parseManifest(bytes: Uint8Array): Parsed<EvidenceManifestV1> {
  if (bytes.byteLength > LIMITS.maxManifestBytes) {
    return { ok: false, error: `manifest exceeds ${LIMITS.maxManifestBytes} bytes` };
  }
  const text = decodeUtf8Strict(bytes);
  if (!text.ok) return text;
  const json = safeJsonParse(text.value, LIMITS.maxJsonDepth);
  if (!json.ok) return json;
  const result = EvidenceManifestV1.safeParse(json.value);
  if (!result.success) {
    const first = result.error.issues[0];
    const path = first?.path.join('.') || '(root)';
    return { ok: false, error: `schema violation at ${path}: ${first?.message ?? 'invalid'}`.slice(0, 300) };
  }
  return { ok: true, value: result.data };
}
