import Icon from '_components/icon';

import './style.css';

export default () => {
  return (
    <div className="resume__info__card">
      <div className="resume__info__card__header">
        <img src="/assets/sylvain.png" alt="Hugo Pasquier" />
      </div>
      <div className="resume__info__card__content">
        <h1>Hugo Pasquier</h1>
        <h2>Game Developer</h2>
        <p>📍 Lyon</p>
        <p>✈️ Français / Anglais </p>
        <p>🚗 Permis B</p>
        <p>✉️ hugo.pasquier6@gmail.com</p>
      </div>
      <div className="resume__info__card__networks">
        <a
          target="_blank"
          rel="noreferrer"
          href="https://www.linkedin.com/in/hugo-pasquier-7b6353202/"
          aria-label="LinkedIn"
        >
          <Icon iconName="linkedin" size={32} color="#1e1e1e" />
        </a>
        <a
          href="mailto:hugo.pasquier6@gmail.com"
          aria-label="Envoyer un e-mail"
        >
          <Icon iconName="mail" size={40} color="#1e1e1e" />
        </a>
        <a
          target="_blank"
          rel="noreferrer"
          href="https://www.github.com/hugopasquier"
          aria-label="GitHub"
        >
          <Icon iconName="github" size={32} color="#1e1e1e" />
        </a>
      </div>
    </div>
  );
};
