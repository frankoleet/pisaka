import { ImageResponse } from "next/og";
import BrandMark from "@/components/BrandMark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: "2px solid #B3DDFF",
      borderRadius: 40,
      background: "linear-gradient(145deg, #70B1E6 0%, #397EBB 34%, #193D68 100%)",
    }}>
      <BrandMark size={150} />
    </div>,
    { ...size },
  );
}
