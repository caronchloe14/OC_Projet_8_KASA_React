import Banner from '../components/banner/banner';
import bannerHome from '../assets/images/banner-home.jpg';
import Card from '../components/card/card';
import { recupererLogements } from '../services/api.js';

function Home() {
  return (
    <main>
      <Banner image={bannerHome} />
        <section className="cards-container">
            <Card />
        </section>
    </main>
  );
}

export default Home;

recupererLogements();