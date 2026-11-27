"use client";

import { geist, instrumentSerif } from "@/styles/fonts";
import "@/styles/globals.css";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en" className={`${geist.variable} ${instrumentSerif.variable}`}>
      <body>
        <main className="container-shell status-panel">
          <h1 className="section-heading">The site couldn’t load.</h1>
          <div className="status-actions">
            <button type="button" className="action action--primary" onClick={reset}>Try again</button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Recover with a full page load when the root layout fails. */}
            <a className="action action--secondary" href="/">Back to home</a>
          </div>
        </main>
      </body>
    </html>
  );
}
