import { Poppins } from "next/font/google";
import { MotionProvider } from "@/components/layout/MotionProvider";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Inforisen — World's Best and Cheapest SMM Panel Services Provider",
  description:
    "4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K, with orders beginning in 1 minute.",
};

/* Restores the saved appearance before first paint so the theme never flashes. */
const themeBootstrap = `try{var t=localStorage.getItem("inforisen-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className="flex min-h-full flex-col bg-canvas font-sans text-ink">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
