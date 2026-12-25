"use client";

import { useState } from "react";
import { EMAIL } from "@/constants/site";

const labels = { idle: "Copy address", done: "Address copied", failed: "Select the address to copy it" };

const CopyEmail = () => {
  const [state, setState] = useState<keyof typeof labels>("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setState("done");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="cursor-pointer rounded-full border border-muted-foreground/60 px-6 py-3 font-medium transition-colors hover:border-lamp hover:text-lamp"
    >
      {labels[state]}
    </button>
  );
};

export default CopyEmail;
