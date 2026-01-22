import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Café Delight - Gurgaon's Premium Coffee & Dining",
  description: "Experience the finest coffee, breakfast, and snacks in Gurgaon. Browse our menu and order from your table.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
