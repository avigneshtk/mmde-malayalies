import "./globals.css";
import Animations from "./animations";

export const metadata = {
  title: "MMDE Malayalies",
  description: "A home for Kerala's photos, stories and reels.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ml">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Malayalam:wght@400;700;800&family=Chilanka&display=swap" />
      </head>
      <body>
        {children}
        <Animations />
      </body>
    </html>
  );
}
