import { featuredProducts } from '@/data/content';
import Header from '@/components/Header';
import About from '@/components/About';
import Deals from '@/components/Deals';
import Collections from '@/components/Collections';
import Classes from '@/components/Classes';
import Store from '@/components/Store';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <About />
      <Deals />
      <Collections featured={featuredProducts} />
      <Classes />
      <Store />
      <Contact />
      <Footer />
    </div>
  );
}
