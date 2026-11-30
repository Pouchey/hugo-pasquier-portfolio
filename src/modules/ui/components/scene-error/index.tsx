import { useLandingContext } from '_modules/landing/hooks/useContext';

import './style.css';

const SceneError = () => {
  const { dispatch } = useLandingContext();
  return (
    <div className="scene__error" role="alert">
      <p>
        La vue 3D n’a pas pu s’afficher. Vérifiez que WebGL est activé dans
        votre navigateur, puis rechargez la page. Tous les projets restent
        accessibles depuis l’accueil.
      </p>
      <button className="button" onClick={() => dispatch({ type: 'show' })}>
        Voir les projets
      </button>
    </div>
  );
};

export default SceneError;
