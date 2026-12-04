import type { Metadata } from "next";
import { PolicyText } from "@/components/site/PolicyText";
import { ZIONAMAZON_PRIVACY_MD } from "@/content/zionamazon-privacy";

// A fixed page in code, not an editor page: Amazon reviews this exact text for the
// Amazon Ads API application, so it must not change by accident from the editor.

const title = "ZionAmazon Privacy Policy | Zion4commerce";
const description = "How ZionAmazon by Zion4commerce collects, uses, protects and deletes Amazon seller, vendor and advertising data.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/zionamazon-privacy" },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: "/zionamazon-privacy", siteName: "Zion4commerce", type: "article" },
  twitter: { card: "summary", title, description },
};

export default function ZionAmazonPrivacyPage() {
  return (
    <section className="sec f-paper policy">
      <div className="container">
        <article className="policy__body">
          <PolicyText markdown={ZIONAMAZON_PRIVACY_MD} />
        </article>
      </div>
    </section>
  );
}
