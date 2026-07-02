"use client";

import { useEffect, useState } from "react";

export function TypedText({ strings }: { strings: string[] }) {
  const [text, setText] = useState("");
  const [stringIndex, setStringIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[stringIndex % strings.length];
    const typeSpeed = 50;
    const backSpeed = 35;
    const backDelay = 2000;
    const startDelay = 400;

    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), backDelay);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setStringIndex((i) => (i + 1) % strings.length);
      }, startDelay);
    } else {
      timeout = setTimeout(
        () => {
          setText((t) =>
            deleting
              ? current.slice(0, t.length - 1)
              : current.slice(0, t.length + 1)
          );
        },
        deleting ? backSpeed : typeSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, stringIndex, strings]);

  return (
    <>
      {text}
      <span className="typed-cursor">|</span>
    </>
  );
}
