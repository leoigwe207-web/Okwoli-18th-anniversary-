import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "18 Years of Love | The Okwolis",
  description: "Celebrating 18 beautiful years of love, laughter and togetherness — Mr. Okwoli Eugene Okechukwu & Mrs Ezeudo Chinenye Emmanuella.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}