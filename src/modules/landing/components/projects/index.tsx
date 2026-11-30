import projects from '_assets/projects';

import Item from './Item';
import './style.css';

const Projects = () => (
  <div className="landing__projects">
    <h2 className="landing__projects__title">Mes projets</h2>
    <div className="landing__projects__list">
      {projects.map((project) => (
        <Item key={project.name} project={project} />
      ))}
    </div>
  </div>
);

export default Projects;
