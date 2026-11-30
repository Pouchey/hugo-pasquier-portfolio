import { MonitorType } from './types/Monitor';

/** Overview of the room, used when no monitor is focused. */
export const overview = {
  position: [8.6, 2.6, 14.2] as const,
  lookAt: [3.6, 3.4, 4.43] as const,
  fov: 70,
};

/** Ordered as they appear on screen: top to bottom, left to right. */
export const monitors: MonitorType[] = [
  {
    id: '6',
    projectName: 'Sans Logique',
    position: [3.03, 4.35, 9.43],
    rotation: [0.93, -0.02, -3.1],
  },
  {
    id: '2',
    projectName: 'Radial Jump',
    position: [4.73, 4.57, 7.28],
    rotation: [1.79, -0.17, 2.65],
  },
  {
    id: '3',
    projectName: "Générateur d'arbres",
    position: [6.83, 4.05, 6.74],
    rotation: [1.53, -0.03, 2.23],
  },
  {
    id: '1',
    projectName: 'Nano defense',
    position: [3.39, 1.7, 8.05],
    rotation: [1.61, 0, 2.76],
  },
  {
    id: '4',
    projectName: 'Earth OpenGL',
    position: [6.69, 2.07, 6.7],
    rotation: [1.46, -0.08, 2.52],
  },
  {
    id: '5',
    projectName: 'Ray Tracer',
    position: [5.48, 0.5, 7.83],
    rotation: [1.41, 0.09, 2.58],
  },
];

export const getMonitor = (id: string | null) =>
  monitors.find((monitor) => monitor.id === id);

/** Monitor before (-1) or after (+1) the given one, looping. */
export const getSiblingMonitor = (id: string | null, step: 1 | -1) => {
  const index = monitors.findIndex((monitor) => monitor.id === id);
  if (index === -1) return monitors[step === 1 ? 0 : monitors.length - 1];
  return monitors[(index + step + monitors.length) % monitors.length];
};
