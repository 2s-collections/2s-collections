import "./globals.css";

export const metadata = {
  title: "2S COLLECTIONS | Men's Fashion",
  description: "Discover quality men's clothing at 2S COLLECTIONS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
