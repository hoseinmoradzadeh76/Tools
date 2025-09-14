import "./fonts/vazirmatn/font.css"
import "./globals.css";
import { SearchProvider } from "@/context/SearchContext";

export const metadata = {
  title: "Tools",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
       <SearchProvider>
           {children}
       </SearchProvider>
      </body>
    </html>
  );
}