import Banner from '../components/banner/banner';
import bannerHome from '../assets/images/banner-home.jpg';
import Card from '../components/card/card';
import { recupererLogements } from '../services/api.js';
import { useState, useEffect } from 'react';

// On initialise le state logements comme un tableau vide, 'logements' = [].
// useEffect déclenche la récupération des logements (recupererLogements),
// depuis l'API au premier affichage de Home.
// Lorsque les données arrivent, setLogements met à jour le state / le tableau 'logements'.

function Home() {
  const [logements, setLogements] = useState([]);
  useEffect(()=>{
    recupererLogements()
      .then(data=> {
        setLogements(data);
      });
  }, []);

  return (
    <main>
      <Banner image={bannerHome} />
        <section className="cards-container">
          {/* On parcourt le tableau des logements récupérés depuis l'API avec map().
          Pour chaque logement (itemLogements), on crée un composant Card.
          On transmet les données du logement à Card via la prop "logement".
          La propriété "key" permet à React d'identifier chaque Card de manière 
          unique grâce à l'id du logement. */}
          {logements.map((itemLogements)=> {
            return (
              <Card key={itemLogements.id} logement={itemLogements} />
            );
          })}
        </section>
    </main>
  );
}

export default Home;