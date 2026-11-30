import projects from '_assets/projects';

export const getProject = (name: string | null) =>
  projects.find((project) => project.name === name);
