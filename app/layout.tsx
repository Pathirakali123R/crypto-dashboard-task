import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Crypto Tracker",
  description: "CoinGecko Clone",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-black">
        <Navbar />

        <main className="pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}