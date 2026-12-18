import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import Header from "@/components/Header";
import { SearchProvider } from "@/components/SearchContext";
import "./globals.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: "Pokedex",
  description: "Un Pokédex construit avec Next.js et l'API PokeAPI.",
  icons: {
    icon: "/pokeball.png",
  },
};

/** Applies the saved or system theme before hydration to avoid a flash. */
const themeScript = `
  try {
    const saved = localStorage.getItem("theme");
    const dark =
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  } catch {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={rubik.variable}>
        <SearchProvider>
          <Header />
          {children}
        </SearchProvider>
      </body>
    </html>
  );
}
