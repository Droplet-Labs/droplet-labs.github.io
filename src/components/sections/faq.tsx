import { faq, CONTACT_EMAIL } from "@/lib/constants";

// Every answer open (no accordion). The questions sit in two columns; the
// first cell holds the line and the link, so each row shares one height.
export function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-h" style={{ "--hm": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="section-head">
          <h2 id="faq-h">{faq.heading}</h2>
        </div>
        <div className="faq grid">
          <div className="faq__item faq__lead span-6">
            <p className="t-lead">{faq.lead}</p>
            <a
              className="link"
              href={`mailto:${CONTACT_EMAIL}`}
              data-analytics-event="email_click"
            >
              Email {CONTACT_EMAIL}
            </a>
          </div>
          {faq.items.map((item) => (
            <div className="faq__item span-6" key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
