"use client";

import { useEffect } from "react";

// The kit's scripts change the DOM (the phone sheet, tabs, effects, moments).
// They are added only after React has hydrated, so hydration never sees their
// changes and never undoes them.
export function KitScripts({ files }: { files: readonly string[] }) {
  useEffect(() => {
    if (document.querySelector("script[data-kit]")) return;
    for (const file of files) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = `/assets/${file}`;
      script.dataset.kit = "";
      document.body.append(script);
    }
  }, [files]);
  return null;
}
