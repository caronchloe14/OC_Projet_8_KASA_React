import { Link } from 'react-router';

function ErrorPage() {
  return (
    <div className="error-content">
      <h1>404</h1>
      <h2>Oups! La page que vous demandez n'existe pas.</h2>
      <Link to='/'>Retourner sur la page d'accueil</Link>
    </div>
  );
}

export default ErrorPage;