import Banner from '../components/banner/banner';
import bannerAbout from '../assets/images/banner-about.jpg';
import Dropdown from '../components/collapse/collapse';
import dropdownData from '../pages/about-data';

function About() {
  return (
    <main>
      <Banner image={bannerAbout} />
      
      {dropdownData.map((item) => (
      <Dropdown
        key={item.title}
        title={item.title}
      >
      {item.content}
      </Dropdown>
      ))}
    </main>
  );
}

export default About;