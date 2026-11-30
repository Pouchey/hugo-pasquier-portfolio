import { useEffect, useRef, useState } from 'react';

import Icon from '_components/icon';

import { useOverlayContext } from '_modules/overlay/hooks/useContext';

import { ProjectType, Technology } from '_types/project';

import { getProject } from '_utils/projects';

import './style.css';

const technologies: Record<Technology, { label: string; icon: string }> = {
  Cpp: { label: 'C++', icon: 'cpp' },
  Csharp: { label: 'C#', icon: 'csharp' },
  GameMaker: { label: 'GameMaker', icon: 'gameMaker' },
  OpenGL: { label: 'OpenGL', icon: 'OpenGL' },
  Unity: { label: 'Unity', icon: 'unity' },
  Unreal: { label: 'Unreal Engine', icon: 'UE5' },
};

const Gallery = ({ name, slider, image }: ProjectType) => {
  const [current, setCurrent] = useState(slider[0] ?? image);

  return (
    <div className="overlay__modal__gallery">
      <img className="overlay__modal__image" src={current} alt={name} />
      {slider.length > 1 && (
        <div className="overlay__modal__thumbnails">
          {slider.map((src, index) => (
            <button
              key={src}
              aria-label={`Image ${index + 1} sur ${slider.length}`}
              aria-current={src === current}
              onClick={() => setCurrent(src)}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ProjectModal = () => {
  const { state, dispatch } = useOverlayContext();
  const ref = useRef<HTMLDialogElement>(null);
  const project = getProject(state.projectName);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (state.isModalOpen && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    if (!state.isModalOpen && dialog.open) dialog.close();
  }, [state.isModalOpen]);

  const close = () => dispatch({ type: 'closeProject' });

  return (
    <dialog
      ref={ref}
      className="overlay__modal"
      aria-labelledby="project-title"
      onClose={close}
      // The dialog's content fills it: a click on the dialog itself is a click
      // on its backdrop.
      onClick={(event) => event.target === ref.current && close()}
      onKeyDown={(event) => event.stopPropagation()}
    >
      {project && (
        <article
          key={project.name}
          className="overlay__modal__container"
          style={{ backgroundColor: project.backgroundColor }}
        >
          <Gallery {...project} />
          <div className="overlay__modal__content">
            <h2 id="project-title" className="overlay__modal__title">
              {project.name}
            </h2>
            {project.technologies && (
              <ul className="overlay__modal__technologies">
                {project.technologies.map((technology) => (
                  <li key={technology}>
                    <img
                      src={`/assets/technologies/${technologies[technology].icon}.png`}
                      alt=""
                    />
                    {technologies[technology].label}
                  </li>
                ))}
              </ul>
            )}
            {project.release && <p>Sortie : {project.release}</p>}
            {project.description
              .trim()
              .split(/\n\s*\n/)
              .map((paragraph) => (
                <p key={paragraph} className="overlay__modal__description">
                  {paragraph}
                </p>
              ))}
            <div className="overlay__modal__links">
              {project.github && (
                <a
                  className="button"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon iconName="github" size={22} />
                  Voir sur GitHub
                </a>
              )}
              {project.itchio && (
                <a
                  className="button"
                  href={project.itchio}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon iconName="itchio" size={22} />
                  Voir sur itch.io
                </a>
              )}
            </div>
          </div>
          <button
            className="overlay__modal__close"
            aria-label="Fermer"
            onClick={close}
          >
            ×
          </button>
        </article>
      )}
    </dialog>
  );
};

export default ProjectModal;
