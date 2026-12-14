import Link from "next/link";
import Image from "next/image";
import { getSettings } from "@/lib/settings";

export default async function Footer() {
  const st = await getSettings();
  const socials = [
    ["Instagram", "IG", st.instagram],
    ["LinkedIn", "IN", st.linkedin],
    ["X", "X", st.x],
    ["TikTok", "TT", st.tiktok],
  ].filter(([, , url]) => url) as [string, string, string][];
  const tel = "tel:" + st.phone.replace(/[^+\d]/g, "");
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="logo">
              <Image
                src="/images/ecolara-logo.png"
                alt="Ecolara"
                width={40}
                height={40}
                priority
              />
              Ecolara
            </Link>
            <p>
              Gamifying climate action for young Nigerians, through education,
              outreach, and technology.
            </p>
            {socials.length > 0 && (
              <div className="footer-socials">
                {socials.map(([name, short, url]) => (
                  <a key={name} href={url} aria-label={name} target="_blank" rel="noopener noreferrer">
                    {short}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="newsletter-box">
            <h4>Get climate stories in your inbox</h4>
            <p>
              One email a month. Field notes, reports, and what our programmes
              are learning.
            </p>
            <form
              className="newsletter-form"
              action="/api/newsletter"
              method="post"
            >
              <input
                type="email"
                placeholder="you@email.com"
                required
                aria-label="Email address"
              />
              <button type="submit" className="btn btn-amber">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="footer-grid">
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/programs">Our Programmes</Link>
              </li>
              <li>
                <Link href="/get-involved">Get Involved</Link>
              </li>
              <li>
                <Link href="/labs">Ecolara Labs</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Insights</h4>
            <ul>
              <li>
                <Link href="/insights/blog">Blog</Link>
              </li>
              <li>
                <Link href="/insights/research">Research & Reports</Link>
              </li>
              <li>
                <Link href="/insights/comics">Ecolara Comics</Link>
              </li>
              <li>
                <Link href="/insights/releases">Toolkits</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Contact Us</h4>
            <ul>
              <li>
                <a href={"mailto:" + st.email}>{st.email}</a>
              </li>
              <li>
                <a href={tel}>{st.phone}</a>
              </li>
              <li>
                <span style={{ fontSize: "0.9rem", color: "#b7ccb9" }}>{st.location}</span>
              </li>
            </ul>
          </div>
          {socials.length > 0 && (
            <div>
              <h4>Follow @EcolaraHQ</h4>
              <ul>
                {socials.map(([name, , url]) => (
                  <li key={name}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Ecolara. All rights reserved.</span>
          <span>{st.location}, Nigeria</span>
        </div>
      </div>
    </footer>
  );
}
