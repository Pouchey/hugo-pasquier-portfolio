import Icon from '_components/icon';

import { useLandingContext } from '_modules/landing/hooks/useContext';
import { useOverlayContext } from '_modules/overlay/hooks/useContext';
import { useResumeContext } from '_modules/resume/hooks/useContext';

import SceneNav from './scene-nav';
import './style.css';

const UI = () => {
  const { state: overlay, dispatch: dispatchOverlay } = useOverlayContext();
  const { state: resume, dispatch: dispatchResume } = useResumeContext();
  const { state: landing, dispatch: dispatchLanding } = useLandingContext();

  const showHome = () => {
    dispatchOverlay({ type: 'resetCamera' });
    dispatchLanding({ type: 'show' });
  };

  const isSceneActive =
    !landing.visible && !resume.isResumeOpened && !overlay.isModalOpen;

  return (
    <>
      <header
        className={`ui__header ${landing.visible ? 'opaque' : ''}`}
        inert={resume.isResumeOpened}
      >
        <button className="ui__title" onClick={showHome}>
          Hugo Pasquier
        </button>
        <button
          className="button"
          onClick={() => dispatchResume({ type: 'openResume' })}
        >
          Voir mon CV
        </button>
      </header>
      {isSceneActive && (
        <>
          <SceneNav />
          <div className="ui__networks">
            <a
              className="ui__network"
              href="https://www.linkedin.com/in/hugo-pasquier-7b6353202/"
              target="_blank"
              rel="noreferrer"
            >
              <Icon iconName="linkedin" size={28} />
              <span className="ui__network__name">Hugo Pasquier</span>
            </a>
            <a
              className="ui__network"
              href="https://www.github.com/hugopasquier"
              target="_blank"
              rel="noreferrer"
            >
              <Icon iconName="github" size={28} />
              <span className="ui__network__name">hugopasquier</span>
            </a>
          </div>
        </>
      )}
    </>
  );
};

export default UI;
