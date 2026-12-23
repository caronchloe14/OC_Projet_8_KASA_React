import { Link } from 'react-router';
import './card.css';

//On déclare que Card se nourrirra de la props ({ logement }) 
//-> Cette props alimentée par recupererLogements(), appelée dans Home.jsx pour générer les <Cards />
//On vient nourrir les différents éléments de Card avec les données renvoyées par l'API
//-> l'URL avec l'id du logement, le titre avec "title" et l'image de fond avec "cover"

function Card({ logement }){
  return (
    <Link to={`/logement/:${logement.id}`}> 
        <div className="card" style={{ '--card-cover': `url(${logement.cover})` }}>
            <h3>{logement.title}</h3>
        </div>
    </Link>
  );
}

export default Card;