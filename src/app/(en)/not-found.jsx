import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container py-5">
      <h1>404 - Page Not Found</h1>
      <p>Visit the <Link href="/">homepage</Link> to find a service.</p>
    </section>
  );
}
