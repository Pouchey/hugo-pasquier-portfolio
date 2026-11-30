import {
  BufferGeometry,
  Float32BufferAttribute,
  Object3D,
  PerspectiveCamera,
  Vector3,
} from 'three';

/** How much larger than the screen the framed area is. */
const FRAME_MARGIN = 1.45;

/**
 * Corners of a monitor screen in local space. Every screen of the model is a
 * quad whose first vertices are, seen from the front:
 * 0 = bottom left, 1 = bottom right, 2 = top left.
 */
const getCorners = (geometry: BufferGeometry) => {
  const position = geometry.getAttribute('position');
  const [bottomLeft, bottomRight, topLeft] = [0, 1, 2].map((i) =>
    new Vector3().fromBufferAttribute(position, i)
  );
  return { bottomLeft, bottomRight, topLeft };
};

/**
 * The model's UVs only cover a rotated quarter of the texture: rebuild them so
 * that the whole picture is displayed, the right way up.
 */
export const createScreenGeometry = (source: BufferGeometry) => {
  const geometry = new BufferGeometry();
  geometry.setIndex(source.index);
  for (const [name, attribute] of Object.entries(source.attributes))
    geometry.setAttribute(name, attribute);

  const { bottomLeft, bottomRight, topLeft } = getCorners(source);
  const right = bottomRight.sub(bottomLeft);
  const up = topLeft.sub(bottomLeft);

  const position = geometry.getAttribute('position');
  const uv = new Float32BufferAttribute(position.count * 2, 2);
  const point = new Vector3();
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i).sub(bottomLeft);
    uv.setXY(
      i,
      point.dot(right) / right.lengthSq(),
      point.dot(up) / up.lengthSq()
    );
  }
  geometry.setAttribute('uv', uv);
  geometry.userData.aspect = right.length() / up.length();
  return geometry;
};

/** Where the camera has to be to face the screen and see all of it. */
export const getScreenView = (
  screen: Object3D & { geometry: BufferGeometry },
  camera: PerspectiveCamera,
  overlayRatio: number
) => {
  screen.updateWorldMatrix(true, false);
  const { bottomLeft, bottomRight, topLeft } = getCorners(screen.geometry);
  [bottomLeft, bottomRight, topLeft].forEach((corner) =>
    corner.applyMatrix4(screen.matrixWorld)
  );

  const lookAt = bottomRight.clone().add(topLeft).multiplyScalar(0.5);
  const right = bottomRight.sub(bottomLeft);
  const up = topLeft.sub(bottomLeft);
  const normal = new Vector3().crossVectors(right, up).normalize();

  const tan = Math.tan((camera.fov * Math.PI) / 360);
  const distance =
    Math.max(
      up.length() / 2 / tan / (1 - overlayRatio),
      right.length() / 2 / tan / camera.aspect
    ) * FRAME_MARGIN;

  return { position: normal.multiplyScalar(distance).add(lookAt), lookAt };
};
