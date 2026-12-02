// The MongoDB driver serializes `{field: undefined}` as a real condition
// (matching null), not "omit this key" - so a filter object built from
// optional query params (`{status: req.query.status}` when status wasn't
// passed) silently matches nothing instead of matching everything. Every
// repository's findAll(filter) must strip undefined keys before querying.
export const omitUndefined = <T extends object>(obj: T): Partial<T> =>
  Object.fromEntries(Object.entries(obj).filter(([, value]) => value !== undefined)) as Partial<T>;
