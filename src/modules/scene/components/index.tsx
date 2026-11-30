import { PerformanceMonitor, useProgress } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useState } from 'react';

import UILoader from '_components/ui-loader';

import { useLandingContext } from '_modules/landing/hooks/useContext';
import { useOverlayContext } from '_modules/overlay/hooks/useContext';
import { useResumeContext } from '_modules/resume/hooks/useContext';

import { overview } from '../utils';

import Scene from './Scene';
import CameraRig from './camera-rig';

type Quality = 'high' | 'medium' | 'low';

// Stable reference: the Canvas resets its camera when these options change.
const cameraOptions = {
  position: [...overview.position] as [number, number, number],
  fov: overview.fov,
};

/** Quality is lowered below 30 fps. */
const getBounds = (): [number, number] => [30, 60];

const lower: Record<Quality, Quality> = {
  high: 'medium',
  medium: 'low',
  low: 'low',
};

/** Rendered next to the scene, so it mounts once every asset is loaded. */
const Ready = ({ onReady }: { onReady: () => void }) => {
  useEffect(onReady, [onReady]);
  return null;
};

const LoadingScreen = () => {
  const { progress } = useProgress();
  return <UILoader progress={progress} />;
};

const SceneCanvas = () => {
  const { state: overlay, dispatch } = useOverlayContext();
  const { state: landing } = useLandingContext();
  const { state: resume } = useResumeContext();

  const [ready, setReady] = useState(false);
  const [quality, setQuality] = useState<Quality>('high');
  const handleReady = useCallback(() => setReady(true), []);

  // Nothing is rendered nor streamed while another page covers the scene.
  const active =
    !landing.visible && !resume.isResumeOpened && !overlay.isModalOpen;

  return (
    <>
      <Canvas
        className="scene__canvas"
        dpr={quality === 'high' ? [1, 1.5] : 1}
        frameloop={active ? 'always' : 'demand'}
        camera={cameraOptions}
        onPointerMissed={() => dispatch({ type: 'resetCamera' })}
      >
        <color attach="background" args={['black']} />
        {/* Intensities × π and no decay: the look the scene was lit with,
            before three.js switched to physical light units. */}
        <ambientLight intensity={0.4 * Math.PI} />
        <pointLight
          intensity={Math.PI}
          decay={0}
          position={[1, 1, 20]}
          color="#9d1cc4"
        />
        <pointLight
          intensity={Math.PI}
          decay={0}
          position={[20, 1, 10]}
          color="#d63606"
        />

        <Suspense fallback={null}>
          <group onClick={() => dispatch({ type: 'resetCamera' })}>
            <Scene active={active} reflective={quality !== 'low'} />
          </group>
          <Ready onReady={handleReady} />
        </Suspense>

        <CameraRig monitorId={overlay.monitorId} />
        {active && ready && (
          <PerformanceMonitor
            bounds={getBounds}
            onDecline={() => setQuality((current) => lower[current])}
          />
        )}
      </Canvas>
      {!ready && <LoadingScreen />}
    </>
  );
};

export default SceneCanvas;
