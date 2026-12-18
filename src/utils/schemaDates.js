// Accept real ISO dates only. Missing dates must never become today's date.
export function schemaDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)) return undefined;
  const day = value.slice(0, 10);
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(day).toISOString().slice(0, 10) === day ? value : undefined;
}
