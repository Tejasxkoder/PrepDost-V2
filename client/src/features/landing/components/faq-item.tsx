"use client";

import { useId, useState } from "react";

/** One accordion row. Rows open and close independently, like the prototype. */
export function FaqItem({ question, answer }: { question: string; answer: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <div className="faq-item">
      <button
        className="faq-btn"
        id={`${id}-q`}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-a`}
        onClick={() => setOpen((value) => !value)}
      >
        {question}
        <span className="faq-ic" aria-hidden="true" />
      </button>
      <div className="faq-a" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} inert={!open}>
        <div>
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}
