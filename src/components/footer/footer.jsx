import './footer.css'
import logoFooter from '../../assets/images/logo-ffffff.svg';

function Footer(){
  const copyright = '© 2020 Kasa. All rights reserved';
  return (
    <footer>
        <img src={logoFooter} alt="Logo Kasa"/>
        <p>{copyright}</p>
    </footer>
  );
}

export default Footer 