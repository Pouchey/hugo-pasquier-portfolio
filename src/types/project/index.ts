export type Technology =
  'Cpp' | 'Csharp' | 'GameMaker' | 'OpenGL' | 'Unity' | 'Unreal';

export type ProjectType = {
  name: string;
  short: string;
  description: string;
  image: string;
  /** Still shown on the 3D monitor when `image` is animated. */
  screen?: string;
  /** Played on the 3D monitor. */
  video?: string;
  slider: string[];
  github?: string;
  itchio?: string;
  release?: string;
  technologies?: Technology[];
  backgroundColor?: string;
};
