// Keep the embedded renderer limited to the same API surface used by the viewer.
export {
    ACESFilmicToneMapping, AmbientLight, Box3, BufferAttribute, BufferGeometry, Color,
    DirectionalLight, GridHelper, Group, HemisphereLight, LineBasicMaterial, LineSegments,
    MathUtils, Mesh, MeshPhongMaterial, PerspectiveCamera, Points, PointsMaterial, Scene,
    Sphere, Texture, TextureLoader, Vector3, WebGLRenderer,
} from 'three';
export { OrbitControls } from 'three/addons/controls/OrbitControls.js';
export { MTLLoader } from 'three/addons/loaders/MTLLoader.js';
export { TGALoader } from 'three/addons/loaders/TGALoader.js';
export { DDSLoader } from 'three/addons/loaders/DDSLoader.js';
