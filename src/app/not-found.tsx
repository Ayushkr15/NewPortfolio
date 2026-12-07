import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/content";

import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: site.notFound.title,
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className={`frame ${styles.main}`}>
      <h1 className={styles.title}>{site.notFound.title}</h1>
      <p className={styles.description}>{site.notFound.description}</p>
      <div className={styles.actions}>
        <Button asChild>
          <Link href="/">{site.notFound.home}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/#work">{site.notFound.work}</Link>
        </Button>
      </div>
    </main>
  );
}
