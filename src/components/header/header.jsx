import { NavLink } from 'react-router';
import './header.css'
import logoHeader from '../../assets/images/logo-ff6060.svg'

function Header(){
  return (
  <header>
    <img 
      src={logoHeader} 
      alt="Logo Kasa" 
      className="header-logo"
    />
    <nav>
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Accueil</NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>À Propos</NavLink>
        </li>
      </ul>
    </nav>
  </header>
  );
}

export default Header