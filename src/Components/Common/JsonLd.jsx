import { serializeJsonLd } from "../../utils/serializeJsonLd";

// Render from App Router server components so the JSON-LD is in the initial HTML.
export default function JsonLd({ data }) {
  return data ? (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
  ) : null;
}
