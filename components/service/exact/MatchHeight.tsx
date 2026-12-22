"use client";

import { useEffect, useRef, type ReactNode } from "react";

const MIN_MESSAGE_HEIGHT = 90;

/** Two columns that start and end on the same line on desktop.
 *  The message box of the form on the right grows or shrinks to match the left column,
 *  also when a question is opened or closed. On phones the columns are stacked. */
export default function MatchHeight({
  left,
  right,
}: {
  left: ReactNode;
  right: ReactNode;
}) {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const l = leftRef.current;
    const r = rightRef.current;
    const message = r?.querySelector("textarea");
    if (!l || !r || !message) return;

    // The confidentiality note is not used on this page.
    r.querySelectorAll<HTMLElement>("p, small, span").forEach((el) => {
      if (el.textContent?.trim().startsWith("Your details and files stay confidential"))
        el.style.display = "none";
    });

    // Keep some space between the message box and the submit button.
    const submit = r.querySelector<HTMLElement>('button[type="submit"], button:not([type])');
    if (
      submit &&
      submit.getBoundingClientRect().top - message.getBoundingClientRect().bottom < 20
    )
      submit.style.marginTop = "24px";

    const startHeight = message.style.height;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const match = () => {
      if (!desktop.matches) {
        message.style.height = startHeight;
        return;
      }
      const gap = l.offsetHeight - r.offsetHeight;
      if (Math.abs(gap) < 1) return;
      const height = Math.max(MIN_MESSAGE_HEIGHT, message.offsetHeight + gap);
      message.style.height = `${height}px`;
    };

    match();
    const observer = new ResizeObserver(match);
    observer.observe(l);
    observer.observe(r);
    desktop.addEventListener("change", match);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", match);
    };
  }, []);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
      <div ref={leftRef} className="flow-root min-w-0 text-left">
        {left}
      </div>
      <div ref={rightRef} className="compact-form flow-root min-w-0 text-left">
        {right}
      </div>
    </div>
  );
}