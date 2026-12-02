import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Hex equivalents of the --background and --foreground tokens in globals.css
// (ImageResponse doesn't support oklch).
const Icon = () => {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a192f",
          color: "#64ffda",
          border: "2px solid #64ffda",
          borderRadius: 6,
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        S
      </div>
    ),
    size,
  );
};

export default Icon;
