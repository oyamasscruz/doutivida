import Header from "./components/Header";
import Hero from "./components/Hero";
import HowToWork from "./components/HowToWork";
import Services from "./components/Services";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import type { Variante } from "./config/variante";

export default function App({ variante = "site" }: { variante?: Variante }) {
  return (
    <>
      <Header variante={variante} />
      <main>
        <Hero variante={variante} />
        <HowToWork variante={variante} />
        <Services variante={variante} />
        <Faq variante={variante} />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
