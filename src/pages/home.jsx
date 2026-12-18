import Banner from '../components/banner/banner';
import bannerHome from '../assets/images/banner-home.jpg';
import Card from '../components/card/card';

function Home() {
  return (
    <main>
      <Banner image={bannerHome} />
        <section className="cards-container">
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
        </section>
    </main>
  );
}

export default Home;