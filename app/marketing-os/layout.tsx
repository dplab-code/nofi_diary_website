import type { Metadata } from "next";
import Link from "next/link";
import styles from "./marketing.module.css";

export const metadata: Metadata = {
  applicationName: "NoFi Marketing OS",
  title: { default: "NoFi Marketing OS", template: "%s | NoFi Marketing OS" },
  description: "A private workspace for planning and measuring NoFi Diary marketing activities.",
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  openGraph: { title: "NoFi Marketing OS", description: "Product information and Google data access disclosures.", type: "website", images: [] },
};

export default function MarketingLayout({children}: {children: React.ReactNode}) {
  return <div className={styles.page}>
    <a className={styles.skip} href="#marketing-content">Skip to content</a>
    <header className={styles.header}><Link className={styles.brand} href="/marketing-os">NoFi <span>Marketing OS</span></Link><Link href="/">NoFi Diary website</Link></header>
    <main id="marketing-content" className={styles.main}>{children}</main>
    <footer className={styles.footer}><Link href="/marketing-os">About Marketing OS</Link><Link href="/marketing-os/privacy">Marketing OS privacy</Link><a href="mailto:hello@nofidiary.com">Contact</a></footer>
  </div>;
}
