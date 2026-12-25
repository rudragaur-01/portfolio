"use client";

import { useEffect, useRef, useState } from "react";
import { responseTime } from "@/constants/mock";

const SLOWDOWN = 25;
const { before, after } = responseTime;

const rows = [
  { label: "Before", ms: before, bar: "bg-[#5b5b69]" },
  { label: "After", ms: after, bar: "bg-lamp shadow-[0_0_3rem_rgb(243_191_148/0.45)]" },
];

const SpeedTest = () => {
  const chart = useRef<HTMLDivElement>(null);
  // 0 means "not played yet": the bars render complete, so they work without JS.
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!chart.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRun(1);
        observer.disconnect();
      },
      { threshold: 0.6 }
    );
    observer.observe(chart.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid gap-x-16 gap-y-10 rounded-2xl bg-card p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:p-14">
      <div>
        <h3 className="text-3xl leading-tight tracking-[-0.02em] text-balance">
          Cutting API response time from {before} to {after} ms
        </h3>
        <p className="mt-4 max-w-[46ch] text-muted-foreground">
          I reworked the MongoDB aggregation pipelines and queries. The average
          response now takes about a quarter of the time.
        </p>
        <button
          type="button"
          onClick={() => setRun((n) => n + 1)}
          className="mt-6 cursor-pointer rounded-full border border-muted-foreground/60 px-5 py-2.5 font-medium transition-colors hover:border-lamp hover:text-lamp motion-reduce:hidden"
        >
          Run it again
        </button>
      </div>

      <div ref={chart} className="space-y-8 self-center">
        {rows.map(({ label, ms, bar }) => (
          <div key={label}>
            <p className="flex items-baseline gap-3">
              <span className="text-4xl tracking-[-0.03em] sm:text-5xl">{ms} ms</span>
              <span className="text-muted-foreground">{label}</span>
            </p>
            <div
              key={run}
              className={`mt-4 h-3 origin-left rounded-full ${bar} ${run ? "race" : ""}`}
              style={{ width: `${(ms / before) * 100}%`, animationDuration: `${ms * SLOWDOWN}ms` }}
            />
          </div>
        ))}
        <p className="text-muted-foreground motion-reduce:hidden">
          Played {SLOWDOWN} times slower than real life.
        </p>
      </div>
    </div>
  );
};

export default SpeedTest;
