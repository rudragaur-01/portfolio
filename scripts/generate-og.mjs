// Renders public/og.png (1200x630) for social previews. Run: npm run generate:og
import { writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";

// Site dark theme tokens (app/globals.css), converted from oklch.
const colors = {
  background: "#0c0b0a",
  foreground: "#f1f1ef",
  muted: "#9b9893",
  border: "rgba(255,255,255,0.1)",
  success: "#4fce7c",
};

const loadFonts = async () => {
  const css = await fetch(
    "https://fonts.googleapis.com/css2?family=Geist:wght@400;600&family=Geist+Mono:wght@400&display=swap"
  ).then((res) => res.text());

  const faces = [...css.matchAll(/font-family: '([^']+)';[^}]*?font-weight: (\d+);[^}]*?url\(([^)]+)\)/g)];
  return Promise.all(
    faces.map(async ([, name, weight, url]) => ({
      name,
      weight: Number(weight),
      data: await fetch(url).then((res) => res.arrayBuffer()),
    }))
  );
};

const image = h(
  "div",
  {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "72px 80px",
      backgroundColor: colors.background,
      backgroundImage:
        "radial-gradient(ellipse 60% 55% at 50% -10%, rgba(255,255,255,0.08), transparent)",
      color: colors.foreground,
      fontFamily: "Geist",
    },
  },
  h(
    "div",
    { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } },
    h("div", { style: { fontFamily: "Geist Mono", fontSize: 28 } }, "rudra.gaur"),
    h(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "10px 20px",
          borderRadius: 999,
          border: `1px solid ${colors.border}`,
          backgroundColor: "#161514",
          color: colors.muted,
          fontSize: 22,
        },
      },
      h("div", {
        style: { width: 12, height: 12, borderRadius: 999, backgroundColor: colors.success },
      }),
      "Open to new opportunities"
    )
  ),
  h(
    "div",
    { style: { display: "flex", flexDirection: "column" } },
    h(
      "div",
      { style: { fontSize: 120, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1 } },
      "Rudra Gaur"
    ),
    h(
      "div",
      { style: { marginTop: 24, fontSize: 44, color: "rgba(241,241,239,0.8)" } },
      "Full Stack Developer"
    )
  ),
  h(
    "div",
    {
      style: {
        display: "flex",
        justifyContent: "space-between",
        gap: 32,
        paddingTop: 32,
        borderTop: `1px solid ${colors.border}`,
        fontFamily: "Geist Mono",
        fontSize: 22,
        color: colors.muted,
      },
    },
    h("div", null, "React · Next.js · Node.js · MongoDB · PostgreSQL"),
    h("div", null, "rudradev.vercel.app")
  )
);

const response = new ImageResponse(image, {
  width: 1200,
  height: 630,
  fonts: await loadFonts(),
});
await writeFile(new URL("../public/og.png", import.meta.url), Buffer.from(await response.arrayBuffer()));
console.log("Wrote public/og.png");
