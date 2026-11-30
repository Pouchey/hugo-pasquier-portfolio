import { useCallback, useEffect } from 'react';

import Icon from '_components/icon';

import { useOverlayContext } from '_modules/overlay/hooks/useContext';
import { getMonitor, getSiblingMonitor } from '_modules/scene/utils';

import './style.css';

/** Browses the monitors without having to aim at them. */
const SceneNav = () => {
  const { state, dispatch } = useOverlayContext();
  const { monitorId } = state;
  const projectName = getMonitor(monitorId)?.projectName;

  const move = useCallback(
    (step: 1 | -1) =>
      dispatch({
        type: 'focusMonitor',
        monitorId: getSiblingMonitor(monitorId, step).id,
      }),
    [monitorId, dispatch]
  );

  useEffect(() => {
    const handleKeyDown = ({ key }: KeyboardEvent) => {
      if (key === 'ArrowLeft') move(-1);
      if (key === 'ArrowRight') move(1);
      if (key === 'Escape') dispatch({ type: 'resetCamera' });
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [move, dispatch]);

  return (
    <nav className="scene__nav" aria-label="Projets de la scène">
      <div className="scene__nav__bar">
        <button
          className="scene__nav__arrow"
          aria-label="Projet précédent"
          onClick={() => move(-1)}
        >
          <Icon iconName="chevron-left" size={18} />
        </button>
        {projectName ? (
          <button
            className="scene__nav__project"
            onClick={() => dispatch({ type: 'openProject', projectName })}
          >
            <strong>{projectName}</strong>
            <span>Voir le projet</span>
          </button>
        ) : (
          <p className="scene__nav__hint">Cliquez sur un écran</p>
        )}
        <button
          className="scene__nav__arrow next"
          aria-label="Projet suivant"
          onClick={() => move(1)}
        >
          <Icon iconName="chevron-left" size={18} />
        </button>
      </div>
      <button
        className="scene__nav__back"
        style={{ visibility: projectName ? 'visible' : 'hidden' }}
        onClick={() => dispatch({ type: 'resetCamera' })}
      >
        Vue d’ensemble
      </button>
    </nav>
  );
};

export default SceneNav;
