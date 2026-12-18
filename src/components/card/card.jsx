import { Link } from 'react-router';
import './card.css';

function Card(){
  return (
    <Link to="/logement">
        <div className="card">
            <h3>Titre de la location</h3>
        </div>
    </Link>
  );
}

export default Card;