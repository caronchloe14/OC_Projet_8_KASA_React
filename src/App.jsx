//Composant principal, ici que commence vraiment l'application//
import { BrowserRouter } from 'react-router';
import './styles/App.css'
import Header from './components/header/header'
import Router from './router/router'
import Home from './pages/home'
import Footer from './components/footer/footer'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className="main-content">
        <Router />
      </div> {/*On affiche la page ciblée avec son l'URL*/}
      <Footer />
    </BrowserRouter>
  )
}

export default App 