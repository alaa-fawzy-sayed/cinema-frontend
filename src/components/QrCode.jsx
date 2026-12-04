import { QRCodeSVG } from "qrcode.react";

// Real scannable QR. The value holds the ticket ID, booking ID, movie, time and seats.
export default function QrCode({ value }) {
  return (
    <div className="qr" role="img" aria-label="QR code for the ticket">
      <QRCodeSVG value={value} size={140} level="M" marginSize={1} />
    </div>
  );
}
