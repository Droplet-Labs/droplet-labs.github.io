import {
  BRAND,
  CONTACT_EMAIL,
  closing,
  footer,
  socialLinks,
} from "@/lib/constants";
import { BookCall } from "@/components/kit";

// footer.closing: the close (close-type: one line, one big button) and the
// footer (footer-columns) in one last screen.
export function Closing() {
  return (
    <footer
      className="footer closing ground-inverse"
      id="contact"
      aria-labelledby="close-h"
    >
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">{closing.heading}</h2>
            <p>{closing.body}</p>
          </div>
          <BookCall
            position="footer"
            className="btn btn--primary btn--xl btn--wide"
          />
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo wordmark" href="#top">
                <span>
                  {BRAND}
                  <span className="wordmark__dot" aria-hidden="true" />
                </span>
              </a>
              <p className="footer__lede">{footer.lede}</p>
            </div>
            {footer.columns.map((column) => (
              <div className="span-2 footer__col" key={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="footer__legal">
            <span>
              &copy; {new Date().getFullYear()} {BRAND} &nbsp;{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                data-analytics-event="email_click"
              >
                {CONTACT_EMAIL}
              </a>
              {socialLinks.map((link) => (
                <span key={link.label}>
                  {" "}
                  &nbsp;{" "}
                  <a
                    href={link.href}
                    data-analytics-event={`${link.label.toLowerCase()}_click`}
                  >
                    {link.label}
                  </a>
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
