const SIZE = 21;
// Position of the three big corner squares (top-left, top-right, bottom-left).
const corners = [
  [0, 0],
  [14, 0],
  [0, 14],
];
const inCorner = (x, y) => corners.some(([cx, cy]) => x >= cx && x < cx + 7 && y >= cy && y < cy + 7);
const cornerDark = (x, y) => {
  const [cx, cy] = corners.find(([a, b]) => x >= a && x < a + 7 && y >= b && y < b + 7);
  const m = Math.max(Math.abs(x - cx - 3), Math.abs(y - cy - 3));
  return m === 3 || m <= 1;
};

// Placeholder QR (corner squares + fixed pattern). A real QR library replaces this later.
export default function QrCode({ seed }) {
  const cells = [];
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++)
      cells.push(inCorner(x, y) ? cornerDark(x, y) : (x * 7 + y * 13 + seed * 31 + x * y) % 5 < 2);
  return (
    <div className="qr" aria-label="QR code">
      {cells.map((dark, i) => (
        <i key={i} className={dark ? "b" : ""} />
      ))}
    </div>
  );
}
