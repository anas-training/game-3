/**
 * PLAYER SETUP
 *
 * This module defines the player entity, its components, and the factory
 * for creating its physics body. It follows the new declarative pattern.
 */
import * as THREE from "three";
import { CoreComponents } from "rosebud-threejs-game-engine";
import { GAME_CONFIG } from "./config.js";
import { getTerrainHeight } from "./gameUtils.js";

const {
  createCameraDirection,
  createTransform,
  createMovementState,
  createStateMachine,
  createTriggerDetector,
} = CoreComponents;

// --- Player State Machine Definition ---
const playerStateMachineDefinition = {
  initial: "idle",
  states: {
    idle: {
      animation: "Idle",
      transitions: [
        {
          to: "airborne",
          when: { property: "grounded", is: "===", than: false },
        },
        { to: "run", when: { property: "speed", is: ">", than: 4.0 } },
        { to: "walk", when: { property: "speed", is: ">", than: 0.5 } },
      ],
    },
    walk: {
      animation: "Walk",
      transitions: [
        {
          to: "airborne",
          when: { property: "grounded", is: "===", than: false },
        },
        { to: "run", when: { property: "speed", is: ">", than: 4.0 } },
        { to: "idle", when: { property: "speed", is: "<", than: 0.5 } },
      ],
    },
    run: {
      animation: "Run",
      transitions: [
        {
          to: "airborne",
          when: { property: "grounded", is: "===", than: false },
        },
        { to: "walk", when: { property: "speed", is: "<", than: 4.0 } },
      ],
    },
    airborne: {
      animation: "Idle", // Fallback animation
      transitions: [
        { to: "idle", when: { property: "grounded", is: "===", than: true } },
      ],
    },
  },
};

// --- Player Physics Body Factory ---

/**
 * This factory function contains the logic for creating the player's
 * specific physics body and collider. It will be registered with the engine.
 * @param {Object} entity - The entity the body is for.
 * @param {Object} context - Context from the engine.
 * @param {RAPIER.World} context.physicsWorld - The Rapier world.
 * @param {RAPIER} context.RAPIER - The Rapier library instance.
 * @returns {Object} A physicsBody component structure.
 */
function gamePlayerBodyFactory(entity, { physicsWorld, RAPIER }) {
  const { position } = entity.transform;
  const halfHeight = GAME_CONFIG.PLAYER.CAPSULE_HEIGHT / 2;
  const radius = GAME_CONFIG.PLAYER.CAPSULE_RADIUS;

  const bodyDesc = RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(
    position.x,
    position.y,
    position.z
  );
  const rigidBody = physicsWorld.createRigidBody(bodyDesc);

  const colliderDesc = RAPIER.ColliderDesc.capsule(
    halfHeight,
    radius
  ).setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
  const collider = physicsWorld.createCollider(colliderDesc, rigidBody);

  // The character controller is tightly coupled to the player body
  const controller = physicsWorld.createCharacterController(
    GAME_CONFIG.PHYSICS.CHARACTER_CONTROLLER_OFFSET
  );
  controller.enableAutostep(
    GAME_CONFIG.PHYSICS.AUTO_STEP_HEIGHT,
    GAME_CONFIG.PHYSICS.AUTO_STEP_MIN_WIDTH,
    true
  );
  controller.enableSnapToGround(GAME_CONFIG.PHYSICS.SNAP_TO_GROUND_DISTANCE);
  controller.setMaxSlopeClimbAngle(
    (GAME_CONFIG.PHYSICS.MAX_SLOPE_CLIMB_ANGLE * Math.PI) / 180
  );
  controller.setMinSlopeSlideAngle(
    (GAME_CONFIG.PHYSICS.MIN_SLOPE_SLIDE_ANGLE * Math.PI) / 180
  );
  controller.setApplyImpulsesToDynamicBodies(true);

  // Return the structure expected by the physicsBody component
  return { rigidBody, collider, controller };
}

/**
 * Custom avatar mesh factory for the player - Aboodi in his bubble!
 */
function playerAvatarMeshFactory(entity) {
  const group = new THREE.Group();
  
  // Create a sprite with the avatar image - MUCH BIGGER and clearer!
  const textureLoader = new THREE.TextureLoader();
  const texture = textureLoader.load('https://play.rosebud.ai/assets/Gemini_Generated_Image_8z0gu8z0gu8z0gu8__1_-removebg-preview.png?LCg8');
  
  const spriteMaterial = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.1,
    depthWrite: true
  });
  
  const sprite = new THREE.Sprite(spriteMaterial);
  // Make Aboodi MUCH bigger! Maintain aspect ratio (427x585 = 0.73 ratio)
  sprite.scale.set(4.0, 5.5, 1); // Big size so we can see him clearly!
  sprite.position.y = 2.0; // Lift higher to show full character
  
  group.add(sprite);
  
  // Add a bigger, more visible glow effect around Aboodi
  const glowGeometry = new THREE.SphereGeometry(2.5, 16, 16);
  const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0x4ecdc4,
    transparent: true,
    opacity: 0.25,
    depthWrite: false
  });
  const glow = new THREE.Mesh(glowGeometry, glowMaterial);
  glow.position.y = 2.0;
  group.add(glow);
  
  // Add a subtle shadow plane below
  const shadowGeometry = new THREE.CircleGeometry(2.0, 32);
  const shadowMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.4,
    depthWrite: false
  });
  const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.1;
  group.add(shadow);
  
  return group;
}

/**
 * Standardized player setup function.
 * This function is now responsible for two things:
 * 1. Registering any player-specific factories with the engine.
 * 2. Creating the initial player entity with its declarative components.
 * @param {World} world - ECS world instance.
 * @param {Object} dependencies - Required dependencies from the engine.
 */
export function setupGamePlayer(world, { physics, terrain, renderer }) {
  // 1. Register the factories with the engine
  physics.registerBodyFactory("isPlayer", gamePlayerBodyFactory);
  renderer.registerMeshFactory("playerAvatar", playerAvatarMeshFactory);

  // 2. Define the initial spawn position, calculating height from terrain.
  const spawnPos = GAME_CONFIG.PLAYER.SPAWN_POSITION;

  // Use the terrain resource to get proper height
  const terrainHeight = getTerrainHeight(terrain, spawnPos.x, spawnPos.z);
  const spawnY =
    terrainHeight +
    GAME_CONFIG.PLAYER.SPAWN_HEIGHT_OFFSET +
    (GAME_CONFIG.PLAYER.CAPSULE_HEIGHT / 2);

  const initialPosition = new THREE.Vector3(spawnPos.x, spawnY, spawnPos.z);

  // 3. Create the player entity declaratively with Aboodi avatar!
  const playerEntity = world.add({
    // --- TAGS ---
    isPlayer: true, // This is the key the factory was registered with.
    isInputControlled: true,
    isCameraFollowTarget: { offset: { x: 0, y: 2, z: 0 } }, // Higher offset for bigger sprite

    // --- DATA COMPONENTS ---
    score: { value: 0 },
    transform: createTransform(initialPosition),
    triggerDetector: createTriggerDetector(
      GAME_CONFIG.PLAYER.CAPSULE_RADIUS + 0.5
    ), // Slightly larger than player for collection
    renderable: {
      type: "playerAvatar",
      needsMesh: true
    },
    characterController: {
      speed: GAME_CONFIG.PLAYER.WALK_SPEED,
      runSpeed: GAME_CONFIG.PLAYER.RUN_SPEED,
      jumpStrength: GAME_CONFIG.PLAYER.JUMP_STRENGTH,
    },
    inputMovement: { x: 0, z: 0 },
    inputActions: { jump: false, run: false },
    cameraDirection: createCameraDirection(),
    movementState: createMovementState(),
    stateMachine: createStateMachine(playerStateMachineDefinition),
  });
}
