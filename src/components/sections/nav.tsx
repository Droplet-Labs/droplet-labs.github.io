import { BRAND, navLinks } from "@/lib/constants";
import { BookCall } from "@/components/kit";

// nav-centre: the words in the middle of one fixed, opaque bar. system.js
// turns it into the phone sheet and flips aria-expanded on the toggle.
export function Nav() {
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo wordmark" href="#top">
          <span>
            {BRAND}
            <span className="wordmark__dot" aria-hidden="true" />
          </span>
        </a>
        <nav className="nav__links" aria-label="Main">
          {navLinks.map((link) => (
            <div className="nav__item" key={link.href}>
              <a className="nav__link" href={link.href}>
                {link.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <BookCall position="nav" />
        </div>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-label="Menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
