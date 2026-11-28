import type { Metadata } from "next";
import Link from "next/link";
import styles from "./marketing.module.css";
export const metadata: Metadata = { alternates: { canonical: "https://nofidiary.com/marketing-os" } };

export default function MarketingHome() {
 return <>
  <p className={styles.eyebrow}>Owner-operated workspace</p>
  <h1>NoFi Marketing OS</h1>
  <p className={styles.lead}>A private workspace to plan, review and measure marketing activities for NoFi Diary.</p>
  <div className={styles.panel}><p>Operated by Stefano Di Piazza for the NoFi project. This is the public information page for the workspace and its Google authorization. The operational dashboard runs separately with authenticated access; there is no public registration here.</p></div>
  <h2>What the workspace does</h2>
  <p>Marketing OS brings together daily action proposals, an activity plan, campaign preparation and performance reports. The operator reviews proposals and authorizes actions through the workspace.</p>
  <h2>Why it connects to Google</h2>
  <ul>
   <li><strong>Google Search Console:</strong> read search performance for the NoFi website, including clicks, impressions, click-through rate and position, with date, page, search query, country and device breakdowns.</li>
   <li><strong>YouTube Data and YouTube Analytics:</strong> read the NoFi channel and video information, available engagement statistics, views and estimated watch time.</li>
  </ul>
  <p>These Google connections request read-only access. They do not authorize uploading videos, editing the website or publishing posts. Other connected marketing services and their separately approved actions are distinct from this Google authorization.</p>
  <h2>Separate from the diary</h2>
  <p>NoFi Marketing OS is a management tool, not the NoFi Diary Android application. Its Google connections do not retrieve users’ diary entries, photos, audio recordings or other private diary content.</p>
  <h2>Privacy and contact</h2>
  <p>Read <Link href="/marketing-os/privacy">how Marketing OS accesses, uses, stores and handles Google data</Link> before authorizing access. For questions, contact <a href="mailto:hello@nofidiary.com">hello@nofidiary.com</a>.</p>
 </>;
}
