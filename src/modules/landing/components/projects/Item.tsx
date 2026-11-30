import { useOverlayContext } from '_modules/overlay/hooks/useContext';

import { ProjectType } from '_types/project';

const Item = ({ project }: { project: ProjectType }) => {
  const { dispatch } = useOverlayContext();

  return (
    <button
      className="landing__projects__item"
      onClick={() =>
        dispatch({ type: 'openProject', projectName: project.name })
      }
    >
      <img src={project.image} alt="" loading="lazy" />
      <span className="landing__projects__item__info">
        <strong>{project.name}</strong>
        {project.short !== project.name && <span>{project.short}</span>}
      </span>
    </button>
  );
};

export default Item;
