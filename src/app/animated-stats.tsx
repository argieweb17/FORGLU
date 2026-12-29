"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 13, label: "Specialized engineers" },
  { value: 42, label: "Years of service" },
  { value: 55, label: "Completed projects" },
];

function Counter({ value, label }: { value: number; label: string }) {
  const [count, setCount] = useState(0);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const number = numberRef.current;
    if (!number) return;

    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;

        started = true;
        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setCount(value);
          return;
        }

        const duration = 1500;
        const startTime = performance.now();
        setCount(0);

        const animate = (time: number) => {
          const progress = Math.min((time - startTime) / duration, 1);
          const easedProgress = 1 - (1 - progress) ** 3;
          setCount(Math.round(value * easedProgress));

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          }
        };

        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.4 },
    );

    observer.observe(number);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div className="highlight-item">
      <strong>
        <span ref={numberRef} aria-hidden="true">{count}</span>
        <span className="sr-only">{value}</span>
      </strong>
      <span>{label}</span>
    </div>
  );
}

export default function AnimatedStats() {
  return (
    <section className="highlights" aria-label="Company highlights">
      <div className="highlight-shade" />
      <div className="highlight-grid">
        {stats.map((stat) => (
          <Counter key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </div>
    </section>
  );
}
