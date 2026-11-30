import Icon from '_components/icon';

import './style.css';

export default () => {
  return (
    <footer className="landing__footer">
      <div className="landing__footer__content">
        <a
          href="https://www.github.com/hugopasquier"
          target="_blank"
          rel="noreferrer"
          className="landing__footer__link"
          aria-label="GitHub"
        >
          <Icon iconName="github" size={32} />
        </a>
        <a
          href="mailto:hugo.pasquier6@gmail.com"
          className="landing__footer__link"
          aria-label="E-mail"
        >
          <Icon iconName="mail" size={40} />
        </a>
        <a
          href="https://www.linkedin.com/in/hugo-pasquier-7b6353202/"
          target="_blank"
          rel="noreferrer"
          className="landing__footer__link"
          aria-label="LinkedIn"
        >
          <Icon iconName="linkedin" size={32} />
        </a>
      </div>
    </footer>
  );
};
