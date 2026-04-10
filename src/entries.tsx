import type { EntryDefinition } from "@funstack/static/entries";

export default function getEntries(): EntryDefinition[] {
  return [
    {
      path: "index.html",
      root: () => import("./Root"),
      app: () => import("./App"),
    },
    {
      path: "404.html",
      root: () => import("./Root"),
      app: () => import("./App"),
    },
  ];
}
