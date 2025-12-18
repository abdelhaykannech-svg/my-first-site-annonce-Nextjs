import { Itim, Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/header/header";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/footer";

const itim = Itim({ 
  weight: '400',
  subsets: ['latin'],
  variable: '--font-itim' 
});

const montserrat = Montserrat({ 
  subsets: ['latin'],
  variable: '--font-montserrat' 
});

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter' 
});

export const metadata = {
  title: "Site d’annonces BALLOUCHI",
  description: " Trouver les meilleures annonces en Tunisie. Vendez, achetez et publier votre annonce près de chez vous.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${itim.variable} ${montserrat.variable} ${inter.variable} antialiased`}
      >
        <Header />
        <Navbar />
        <main className="flex-1">{children}</main>
     
        <Footer />
      </body>
    </html>
  );
}
