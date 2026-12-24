import Link from "next/link";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <main className={styles.page} aria-labelledby="not-found-title">
      <div className={styles.container}>
        <div className={styles.errorCode} aria-hidden="true">404</div>
        <h1 id="not-found-title" className={styles.title}>Page not found</h1>
        <p className={styles.description}>Sorry, we couldn’t find the page you’re looking for.</p>
        <div className={styles.actions}>
          <Link href="/" prefetch={false} className={styles.primary}>Back to Home</Link>
          <Link href="/services/" prefetch={false} className={styles.secondary}>Services</Link>
        </div>
      </div>
    </main>
  );
}
