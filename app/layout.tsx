import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "రాత్రి ప్రార్థన - యేసు క్రీస్తు",
  description:
    "రాత్రి పూట యేసు క్రీస్తు ప్రార్థన కోసం ఓ సాంత్వనభరితమైన యాత్ర. తెలుగు వీడియో ప్రార్థనతో పాటు ధ్యానం."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="te" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
