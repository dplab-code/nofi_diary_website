import type { Metadata } from "next";
import styles from "../marketing.module.css";
export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "https://nofidiary.com/marketing-os/privacy" } };

export default function MarketingPrivacy() {
 return <>
  <p className={styles.eyebrow}>Last updated 28 November 2026</p>
  <h1>Marketing OS privacy</h1>
  <p className={styles.lead}>This notice covers NoFi Marketing OS, the owner-operated marketing workspace, and its Google data connections. It is separate from the privacy notice for the NoFi Diary Android application.</p>
  <h2>Who operates the workspace</h2>
  <p>Stefano Di Piazza operates NoFi Marketing OS for the NoFi project. Privacy and data requests can be sent to <a href="mailto:hello@nofidiary.com">hello@nofidiary.com</a>.</p>
  <h2>Data accessed through Google</h2>
  <ul>
   <li><strong>Search Console:</strong> performance data for the authorized NoFi website: clicks, impressions, click-through rate, position and available breakdowns by date, page, search query, country and device.</li>
   <li><strong>YouTube:</strong> the authorized NoFi channel identity; video identifiers, titles, descriptions, publication information and available statistics such as views, likes and comments; and Analytics reports including views and estimated watch time.</li>
   <li><strong>Authorization data:</strong> OAuth credentials and tokens needed to access the authorized resources and renew access without repeatedly asking the operator to sign in.</li>
  </ul>
  <p>The connections use the webmasters.readonly, youtube.readonly and yt-analytics.readonly permissions. Google passwords are entered on Google’s own authorization pages, not collected by Marketing OS. These permissions do not grant access to Gmail, Drive or private NoFi diary content, and do not permit Google account content to be created, edited or deleted.</p>
  <h2>How the data is used</h2>
  <p>Data is used to display performance reports, assess NoFi marketing activities, retain source evidence and help the operator plan and review actions. Missing or unavailable data is kept distinct from an observed zero.</p>
  <p>AI-assisted functions can use context selected by the operator to help with analysis and drafting. Local processing and externally connected AI services are separate options. If the operator selects report data as context for an external AI service, that selected context is transferred to that service for the requested task; authorizing Google alone does not authorize arbitrary onward sharing. Credentials are not report context.</p>
  <h2>Storage and access</h2>
  <p>The operational pilot stores retrieved reports, source records and authorization files on the operator’s workstation and its local application storage. Operational data is accessed through authenticated workspace services. Google API requests use HTTPS. This public website does not provide access to the dashboard, its Google tokens or stored reports.</p>
  <p>Reports and their history remain until removed by the operator; disconnecting Google stops further authorized collection but does not automatically erase existing reports or backups. The operator handles deletion of retained records and backup copies separately. There is no public Google account registration service on these pages.</p>
  <h2>Sharing and limited use</h2>
  <p>Google data is not sold, used for personalized advertising or transferred to data brokers. The workspace does not use Google user data to train generalized AI or machine-learning models. Access and transfers are limited to the functionality described here, operator-authorized service processing, security needs and applicable legal obligations.</p>
  <p>NoFi Marketing OS’s use and transfer of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements. Separately connected services have their own authorization and privacy terms.</p>
  <h2>Disconnecting and deleting data</h2>
  <p>The account holder can revoke access from <a href="https://myaccount.google.com/connections">Google Account third-party connections</a>. Revocation prevents new access once existing access expires or is rejected; it does not delete reports already stored by the workspace. Contact <a href="mailto:hello@nofidiary.com">hello@nofidiary.com</a> to request access information, correction or deletion of retained data. Requests are handled after verifying the requester’s authority over the affected resource.</p>
  <h2>This public information website</h2>
  <p>These pages are hosted on Vercel and include the website’s Vercel Analytics and Speed Insights components for usage and performance measurement. The website also has a Cloudflare event collection service for selected public pages; these Marketing OS information pages are outside that collection’s page list. Visiting these pages does not connect a Google account or disclose the workspace’s Google reports. See the <a href="/privacy">website and NoFi Diary privacy notice</a> for the site’s broader privacy information.</p>
  <h2>Changes</h2>
  <p>This notice will be updated when relevant data practices change. New Google permissions or materially different uses require appropriate disclosure and authorization.</p>
 </>;
}
