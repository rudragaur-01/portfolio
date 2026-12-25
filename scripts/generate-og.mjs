// Renders public/og.png (1200x630) for social previews. Run: npm run generate:og
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import sharp from "sharp";

const colors = { background: "#17171c", foreground: "#f2eee9", muted: "#aeaab0" };

const photo = await sharp(fileURLToPath(new URL("../public/rudra-gaur.png", import.meta.url)))
  .resize({ height: 630 })
  .jpeg({ quality: 92 })
  .toBuffer();

const loadFonts = async () => {
  const css = await fetch(
    "https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400&display=swap"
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
      position: "relative",
      backgroundColor: colors.background,
      color: colors.foreground,
      fontFamily: "Mona Sans",
    },
  },
  h("img", {
    src: `data:image/jpeg;base64,${photo.toString("base64")}`,
    width: 588,
    height: 630,
    style: { position: "absolute", right: 0, top: 0 },
  }),
  h("div", {
    style: {
      position: "absolute",
      right: 388,
      top: 0,
      width: 201,
      height: 630,
      backgroundImage: `linear-gradient(to right, ${colors.background}, rgba(23,23,28,0))`,
    },
  }),
  h(
    "div",
    {
      style: {
        position: "absolute",
        left: 72,
        top: 0,
        bottom: 0,
        width: 600,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      },
    },
    h("div", { style: { fontSize: 88, letterSpacing: "-0.035em", lineHeight: 1.05 } }, "Rudra Gaur"),
    h("div", { style: { marginTop: 24, fontSize: 36, color: colors.muted } }, "Full stack developer, Noida")
  )
);

const response = new ImageResponse(image, {
  width: 1200,
  height: 630,
  fonts: await loadFonts(),
});
await writeFile(new URL("../public/og.png", import.meta.url), Buffer.from(await response.arrayBuffer()));
console.log("Wrote public/og.png");
