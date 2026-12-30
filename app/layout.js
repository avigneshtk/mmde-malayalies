import "./globals.css";

export const metadata = {
  title: "മ്മ്ടെ മലയാളീസ്",
  description: "Kerala photography and videography: food, culture and reels.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
