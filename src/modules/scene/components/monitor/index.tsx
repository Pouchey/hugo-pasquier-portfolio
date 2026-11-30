import { useCursor } from '@react-three/drei';
import { ThreeEvent } from '@react-three/fiber';
import { Suspense, useMemo, useState } from 'react';

import { useOverlayContext } from '_modules/overlay/hooks/useContext';
import { createScreenGeometry } from '_modules/scene/screen';
import { MonitorType } from '_modules/scene/types/Monitor';
import { SceneAssets } from '_modules/scene/types/assets';

import { getProject } from '_utils/projects';

import Screen from './screen';

interface Props extends SceneAssets {
  monitor: MonitorType;
  active: boolean;
}

const Monitor = ({ nodes, materials, monitor, active }: Props) => {
  const { state, dispatch } = useOverlayContext();
  const [hovered, setHovered] = useState(false);
  useCursor(hovered && active);

  const { id } = monitor;
  const prefix = `CubeMonitorArm01001_Cube00${id}`;
  const project = getProject(monitor.projectName);

  const screenGeometry = useMemo(
    () => createScreenGeometry(nodes[`${prefix}_1`].geometry),
    [nodes, prefix]
  );

  // First click brings the camera in front, second one opens the project.
  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (state.monitorId === id)
      dispatch({ type: 'openProject', projectName: monitor.projectName });
    else dispatch({ type: 'focusMonitor', monitorId: id });
  };

  return (
    <group
      name={`Monitor_${id}`}
      position={monitor.position}
      rotation={monitor.rotation}
      scale={0.5}
      onClick={handleClick}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh
        geometry={nodes[prefix].geometry}
        material={materials.customMetalicArm}
      />
      <mesh name={`Screen_${id}`} geometry={screenGeometry}>
        {project && (
          <Suspense fallback={<meshBasicMaterial color="black" />}>
            <Screen
              project={project}
              aspect={screenGeometry.userData.aspect as number}
              active={active}
            />
          </Suspense>
        )}
      </mesh>
      <mesh
        geometry={nodes[`${prefix}_2`].geometry}
        material={materials[`monitoHuelle2dark.00${id}`]}
      />
      <mesh
        geometry={nodes[`${prefix}_3`].geometry}
        material={materials[`HolzverkleidungDark.00${id}`]}
      />
      <mesh
        geometry={nodes[`${prefix}_4`].geometry}
        material={materials['GlowLampBlue.005']}
      />
    </group>
  );
};

export default Monitor;
