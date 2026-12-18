// Match the rich text blocks rendered by the page without stringifying objects.
export function formatSchemaText(value) {
  if (value == null) return "";
  if (Array.isArray(value)) return value.map(formatSchemaText).filter(Boolean).join("\n");
  if (typeof value === "object") {
    if (Array.isArray(value.parts)) return value.parts.map(formatSchemaText).join("");
    if (Array.isArray(value.items)) return formatSchemaText(value.items);
    return formatSchemaText(value.text || value.content || "");
  }
  return String(value)
    .replace(/\\r\\n|\\n/g, "\n")
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#(?:39|x27);/gi, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}
