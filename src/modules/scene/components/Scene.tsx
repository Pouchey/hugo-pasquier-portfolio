import { useGLTF } from '@react-three/drei';

import { SceneAssets } from '../types/assets';
import { monitors } from '../utils';

import Boards from './boards';
import Flat from './flat';
import Ground from './ground';
import Monitor from './monitor';

interface Props {
  active: boolean;
  reflective: boolean;
}

const Scene = ({ active, reflective }: Props) => {
  const { nodes, materials } = useGLTF(
    '/scene.glb',
    false
  ) as unknown as SceneAssets;

  return (
    <group position={[0, -1.5, 0]}>
      <Flat nodes={nodes} materials={materials} />
      <Boards nodes={nodes} materials={materials} />
      <mesh name="Sphere" position={[3.6, 4.58, 4.43]} scale={3}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial color="black" roughness={0.4} />
      </mesh>
      <Ground reflective={reflective} />
      {monitors.map((monitor) => (
        <Monitor
          key={monitor.id}
          nodes={nodes}
          materials={materials}
          monitor={monitor}
          active={active}
        />
      ))}
    </group>
  );
};

useGLTF.preload('/scene.glb', false);

export default Scene;
