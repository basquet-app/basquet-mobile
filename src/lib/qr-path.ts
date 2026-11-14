import QRCode from "qrcode";

// One SVG path tracing every dark module of the QR code, plus the grid size it is drawn on.
export function qrPath(value: string) {
  const { size, data } = QRCode.create(value, { errorCorrectionLevel: "M" }).modules;
  let d = "";
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (data[y * size + x]) d += `M${x} ${y}h1v1h-1z`;
  return { size, d };
}
