import { owned } from "@/lib/constants";

// A statement section: the heading set large (the liquid-type moment ripples
// it under the pointer), then the five things the client keeps.
export function Owned() {
  return (
    <section
      className="section statement ground-inverse"
      id="owned"
      aria-labelledby="owned-h"
      data-moment="liquid-type"
    >
      <div className="wrap">
        <h2 className="mo-lt__type" id="owned-h">
          {owned.heading}
        </h2>
        <ul className="grid owned__list">
          {owned.items.map((item) => (
            <li className="span-4" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
