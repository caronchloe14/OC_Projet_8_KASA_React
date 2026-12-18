import Collapse from '../components/collapse/collapse';
import collapseData from './about-data';
import Slideshow from '../components/slideshow/slideshow';

function Logement() {
  return (
    <main>
      <Slideshow />
      <section className="informative-content">
        <div className="rent-title"></div>
        <div className="rent-place"></div>
        <div className="rent-labels"></div>
        <div className="rent-owner"></div>
        <div className="rent-rate"></div>
      </section>

      <section className="descriptive-content">
        {collapseData.map((item) => (
          <Collapse
            key={item.title}
            title={item.title}
          >
            {item.content}
          </Collapse>
        ))}
      </section>
    </main>
  );
}

export default Logement;