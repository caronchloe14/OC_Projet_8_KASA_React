import { Routes, Route } from 'react-router';
import Home from '../pages/home';
import About from '../pages/about';
import Logement from '../pages/logement';
import ErrorPage from '../pages/error-page';

function Router(){
    return(
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/logement/" element={<Logement />} /> {/*Supprimer une fois les logements injectés*/}
            <Route path="/logement/:id" element={<Logement />} /> {/*On prend en compte l'id du logement dans l'URL*/}
            <Route path="*" element={<ErrorPage />} /> {/* Intercepter toute autre URL que celles connues et afficher la page d'erreur */}
        </Routes>
    )
}

export default Router