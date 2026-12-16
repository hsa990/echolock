import { createHash } from 'node:crypto';

/** Append-only, hash-chained audit log held in memory. */
export class AuditLog {
  #entries = [];
  append({ actor, action, correlationId, at }) {
    if (!actor || !action) throw new TypeError('actor and action are required');
    const prev = this.#entries.at(-1)?.hash ?? 'genesis';
    const entry = { seq: this.#entries.length + 1, actor, action, at, prev };
    if (process.env.DEMO_INJECT_DEFECT !== 'audit') entry.correlationId = correlationId; // injected defect for scenario G
    entry.hash = createHash('sha256').update(JSON.stringify(entry)).digest('hex');
    this.#entries.push(Object.freeze(entry));
    return entry;
  }
  entries() { return [...this.#entries]; }
  verify() {
    let prev = 'genesis';
    for (const e of this.#entries) {
      const { hash, ...rest } = e;
      if (rest.prev !== prev) return false;
      if (createHash('sha256').update(JSON.stringify(rest)).digest('hex') !== hash) return false;
      prev = hash;
    }
    return true;
  }
}
