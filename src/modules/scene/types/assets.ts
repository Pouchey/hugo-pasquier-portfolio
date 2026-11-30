import { Material, Mesh } from 'three';

export interface SceneAssets {
  nodes: Record<string, Mesh>;
  materials: Record<string, Material>;
}
