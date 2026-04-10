import type { ReactNode } from "react";
import "./globals.css";

export default function Root({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>FUNSTACK - Modern Tools for React Apps</title>
        <meta
          name="description"
          content="FUNSTACK is an open-source framework ecosystem for building modern React applications, created by a React expert."
        />
        <meta property="og:title" content="FUNSTACK" />
        <meta
          property="og:description"
          content="Modern tools for React apps — an OSS framework ecosystem by a React expert."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://funstack.work/" />
        <meta property="og:site_name" content="FUNSTACK" />
        <meta
          property="og:image"
          content="https://funstack.work/FUNSTACK_Static_Hero_small.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="FUNSTACK" />
        <meta
          name="twitter:description"
          content="Modern tools for React apps — an OSS framework ecosystem by a React expert."
        />
        <meta
          name="twitter:image"
          content="https://funstack.work/FUNSTACK_Static_Hero_small.png"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
