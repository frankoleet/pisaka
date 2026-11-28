export const brandMarkPath = "M12.6 34.5c1.3-7.3 2.7-16.1 4.2-27.6M15.1 17.5c3.1-4.5 9.3-5.5 12.1-1.7 2.6 3.5.5 9.4-4 10.8-4.2 1.3-7.6-.4-8.6-3.6";

export default function BrandMark({ size = 27 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d={brandMarkPath} stroke="#F6FBFF" strokeWidth="3.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
