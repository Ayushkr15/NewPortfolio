import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/content";

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">
        {site.ui.skipToContent}
      </a>
      <header className="site-header">
        <div className="frame header-inner">
          <Link href="/" className="wordmark">
            {site.shortName}
            <span aria-hidden="true">.</span>
          </Link>
          <nav aria-label={site.ui.navLabel} className="site-nav">
            {site.navigation.map(({ label, href }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            <ThemeToggle label={site.ui.lightMode} />
          </nav>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  const { footer, links, emailAddress } = site;
  return (
    <footer id="contact" className="site-footer">
      <div className="frame footer-inner">
        <div>
          <h2 className="eyebrow">{footer.title}</h2>
          <a href={links.email.href} className="footer-email">
            {emailAddress}
          </a>
        </div>
        <ul className="footer-links">
          {[links.github, links.linkedin].map(({ href, label }) => (
            <li key={href}>
              <a href={href}>
                {label}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
