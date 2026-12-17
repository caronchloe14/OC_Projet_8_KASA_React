import Banner from '../components/banner/banner';
import bannerHome from '../assets/images/banner-home.jpg';
import CardsCollection from '../components/cards-collection/cardsCollection';

function Home() {
  return (
    <main>
      <Banner image={bannerHome} />
      <CardsCollection />
    </main>
  );
}

export default Home;