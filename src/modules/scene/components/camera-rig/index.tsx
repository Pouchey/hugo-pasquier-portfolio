import { useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import { useRef } from 'react';
import { Mesh, PerspectiveCamera, Vector3 } from 'three';

import { getScreenView } from '_modules/scene/screen';
import { overview } from '_modules/scene/utils';

/** Horizontal field of view kept on narrow (portrait) viewports. */
const MIN_HORIZONTAL_FOV = 62;
const MAX_FOV = 100;
const SMOOTH_TIME = 0.4;
const PARALLAX = { x: 1, y: 0.5 };

const toRad = (deg: number) => (deg * Math.PI) / 180;

const getOverviewFov = (aspect: number) => {
  const fov = Math.atan(Math.tan(toRad(MIN_HORIZONTAL_FOV) / 2) / aspect) * 2;
  return Math.min(MAX_FOV, Math.max(overview.fov, (fov * 180) / Math.PI));
};

/** The only place that moves the camera. */
const CameraRig = ({ monitorId }: { monitorId: string | null }) => {
  const lookAt = useRef(new Vector3(...overview.lookAt));
  const isFirstFrame = useRef(true);

  useFrame((state, delta) => {
    const camera = state.camera as PerspectiveCamera;

    const fov = getOverviewFov(state.size.width / state.size.height);
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }

    const screen = monitorId
      ? state.scene.getObjectByName(`Screen_${monitorId}`)
      : undefined;

    const target = screen
      ? getScreenView(screen as Mesh, camera, 0.2)
      : {
          position: new Vector3(
            overview.position[0] + state.pointer.x * PARALLAX.x,
            overview.position[1] + state.pointer.y * PARALLAX.y,
            overview.position[2]
          ),
          lookAt: new Vector3(...overview.lookAt),
        };

    const jump =
      isFirstFrame.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    isFirstFrame.current = false;

    if (jump) {
      camera.position.copy(target.position);
      lookAt.current.copy(target.lookAt);
    } else {
      // Clamp the delta so that the camera does not leap after a pause.
      const dt = Math.min(delta, 0.1);
      easing.damp3(camera.position, target.position, SMOOTH_TIME, dt);
      easing.damp3(lookAt.current, target.lookAt, SMOOTH_TIME, dt);
    }
    camera.lookAt(lookAt.current);
  });

  return null;
};

export default CameraRig;
