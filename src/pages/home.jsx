import Banner from '../components/banner';
import bannerHome from '../assets/images/banner-home.jpg';

function Home() {
  return (
    <main>
      <Banner image={bannerHome} />
    </main>
  );
}

export default Home;