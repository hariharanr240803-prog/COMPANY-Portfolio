import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#111d31",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 36,
        }}
      >
        <svg viewBox="0 0 32 32" width="110" height="110" fill="#eef4ff">
          <path d="M2 10 13 4v9L2 19zm13-7 11-1v9l-11 6zM6 21l11-6v9L6 30zm13-7 11-6v9l-11 7z" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
