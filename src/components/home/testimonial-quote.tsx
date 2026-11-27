"use client";

import { useState } from "react";

const COLLAPSE_THRESHOLD = 200;

export function TestimonialQuote({ quote }: { quote: string }) {
  const [expanded, setExpanded] = useState(false);
  const canCollapse = quote.length > COLLAPSE_THRESHOLD;

  return (
    <div className="testimonial-quote-wrap">
      <blockquote className={canCollapse && !expanded ? "testimonial-quote--clamped" : undefined}>
        <p>“{quote}”</p>
      </blockquote>
      {canCollapse && (
        <button
          type="button"
          className="testimonial-toggle text-link"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
