import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { company } from "../lib/company";

export const alt = `${company.name}: Software development, AI and automation`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [geistSemiBold, geistRegular] = await Promise.all([
    readFile(
      join(
        process.cwd(),
        "node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf",
      ),
    ),
    readFile(
      join(
        process.cwd(),
        "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf",
      ),
    ),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#111d31",
          color: "#f8fafc",
          padding: 72,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg viewBox="0 0 32 32" width="44" height="44" fill="#9fc0ef">
            <path d="M2 10 13 4v9L2 19zm13-7 11-1v9l-11 6zM6 21l11-6v9L6 30zm13-7 11-6v9l-11 7z" />
          </svg>
          <span style={{ fontSize: 30, fontWeight: 600, color: "#eef4ff" }}>
            {company.name}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            maxWidth: 880,
          }}
        >
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.05,
              fontWeight: 600,
              color: "#ffffff",
            }}
          >
            Smart Software. Intelligent Automation. Better Business.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              fontWeight: 400,
              color: "#cdd9ea",
            }}
          >
            Custom software, business websites and AI assistants for growing
            companies.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: geistSemiBold, style: "normal", weight: 600 },
        { name: "Geist", data: geistRegular, style: "normal", weight: 400 },
      ],
    },
  );
}
