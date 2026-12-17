import './cards-collection.css';
import Card from '../card/card';

function CardsCollection(){
    return(
    <section
      className="cards-container"
    >
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
    </section>
  );
}

export default CardsCollection;