/**
 * COLLECTIBLE SETUP
 *
 * This module defines the collectible entities, their components, and the factory
 * for creating their physics bodies.
 */
import * as THREE from "three";
import { CoreComponents } from "rosebud-threejs-game-engine";
import { GAME_CONFIG } from "./config.js";
import { getTerrainHeight, debugLog } from "./gameUtils.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { FontLoader } from "three/addons/loaders/FontLoader.js";

const { createTransform, createTriggerZone } = CoreComponents;

// Cache for loaded font
let fontCache = null;

/**
 * Creates a 3D text mesh for a digraph
 */
async function createDigraphMesh(digraph) {
  // Load font if not cached
  if (!fontCache) {
    const loader = new FontLoader();
    fontCache = await new Promise((resolve, reject) => {
      loader.load(
        'https://threejs.org/examples/fonts/helvetiker_bold.typeface.json',
        resolve,
        undefined,
        reject
      );
    });
  }

  const textGeometry = new TextGeometry(digraph, {
    font: fontCache,
    size: 1.2,
    height: 0.3,
    curveSegments: 12,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 5
  });

  // Center the geometry
  textGeometry.computeBoundingBox();
  const centerOffset = new THREE.Vector3();
  textGeometry.boundingBox.getCenter(centerOffset);
  textGeometry.translate(-centerOffset.x, -centerOffset.y, -centerOffset.z);

  // Create gradient material for consonants vs vowels
  const isVowelDigraph = GAME_CONFIG.DIGRAPHS.VOWEL.includes(digraph);
  const color1 = isVowelDigraph ? 0xff6b6b : 0x4ecdc4; // Red for vowels, cyan for consonants
  const color2 = isVowelDigraph ? 0xffd93d : 0x6bcf7f; // Yellow for vowels, green for consonants

  const material = new THREE.MeshStandardMaterial({
    color: color1,
    emissive: color2,
    emissiveIntensity: 0.3,
    metalness: 0.6,
    roughness: 0.4
  });

  const textMesh = new THREE.Mesh(textGeometry, material);
  return textMesh;
}

/**
 * Mesh factory for digraph collectibles
 */
function digraphMeshFactory(entity) {
  const { digraph } = entity.isDigraphCollectible;
  
  // Create a group to hold the mesh and add rotation animation
  const group = new THREE.Group();
  
  // Create the text mesh asynchronously
  createDigraphMesh(digraph).then(textMesh => {
    group.add(textMesh);
  });
  
  // Store the digraph for the animation system
  group.userData.digraph = digraph;
  group.userData.rotationSpeed = 0.5;
  
  return group;
}

/**
 * Creates and places collectible entities in the world.
 * @param {World} world - ECS world instance.
 * @param {Object} dependencies - Required dependencies from the engine.
 */
export function setupCollectibles(world, { terrain, renderer }) {
  // Register the digraph mesh factory
  renderer.registerMeshFactory("digraph", digraphMeshFactory);

  // Get current level data
  const section = GAME_CONFIG.GAME_STATE.currentSection;
  const levelIndex = GAME_CONFIG.GAME_STATE.currentLevel;
  const levelData = GAME_CONFIG.LEVELS[section][levelIndex];

  levelData.digraphs.forEach((digraph, index) => {
    const pos = levelData.positions[index];
    
    // Calculate terrain height at this position
    const terrainHeight = getTerrainHeight(terrain, pos.x, pos.z);
    const spawnY = Math.max(
      terrainHeight + GAME_CONFIG.COLLECTIBLES.HEIGHT_OFFSET + 1.5,
      2.5
    );

    world.add({
      // --- TAG ---
      isCollectible: true,
      isDigraphCollectible: { digraph },

      // --- DATA ---
      transform: createTransform(new THREE.Vector3(pos.x, spawnY, pos.z)),
      triggerZone: createTriggerZone("collectible", GAME_CONFIG.COLLECTIBLES.TRIGGER_RADIUS),
      renderable: {
        type: "digraph",
        needsMesh: true
      }
    });
  });

  debugLog(`✅ Created ${levelData.digraphs.length} digraph collectibles for ${levelData.name}`);
}

/**
 * System to animate digraph collectibles
 */
export function animateDigraphs(world, dt) {
  const digraphs = world.with("isDigraphCollectible", "renderable");
  
  for (const entity of digraphs) {
    const mesh = entity.renderable.mesh;
    if (mesh && mesh.userData.rotationSpeed) {
      mesh.rotation.y += mesh.userData.rotationSpeed * dt;
      // Add gentle bobbing motion
      const time = Date.now() * 0.001;
      entity.transform.position.y += Math.sin(time * 2) * 0.01;
    }
  }
}
