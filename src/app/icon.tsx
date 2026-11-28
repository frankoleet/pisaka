import { ImageResponse } from "next/og";
import BrandMark from "@/components/BrandMark";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: "1px solid #B3DDFF",
      borderRadius: 8,
      background: "linear-gradient(145deg, #70B1E6 0%, #397EBB 34%, #193D68 100%)",
    }}>
      <BrandMark size={27} />
    </div>,
    { ...size },
  );
}
