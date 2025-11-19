/**
 * ENVIRONMENT OBJECTS SETUP
 *
 * This module defines manually placed environment objects like trees, rocks,
 * grass, and flowers to make the world feel more alive and polished.
 */
import * as THREE from "three";
import { CoreComponents } from "rosebud-threejs-game-engine";
import { GAME_CONFIG } from "./config.js";
import { getTerrainHeight, createGLTFWithScaling, debugLog } from "./gameUtils.js";

const { createTransform } = CoreComponents;

/**
 * Creates and places environment objects in the world.
 * @param {World} world - ECS world instance.
 * @param {Object} dependencies - Required dependencies from the engine.
 */
export function setupEnvironmentObjects(world, { terrain, physics }) {
  debugLog("🌳 Setting up environment objects...");

  // Box physics factory for dynamic objects like chests
  physics.registerBodyFactory("isDynamicBox", (entity, { physicsWorld, RAPIER }) => {
    const { position } = entity.transform;
    
    // Get initial rotation from renderable component
    const rotation = entity.renderable?.rotation || { x: 0, y: 0, z: 0 };
    
    // Create dynamic physics body without rotation (visual handles rotation)
    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(position.x, position.y, position.z);
    const rigidBody = physicsWorld.createRigidBody(bodyDesc);
    
    // Make it heavier and more stable
    rigidBody.setAdditionalMass(50.0); // Much much heavier
    rigidBody.setLinearDamping(0.0);   // No drag - falls fast
    rigidBody.setAngularDamping(2.0);  // Less spinning
    
    // Convert Euler rotation to quaternion for collider
    const euler = new THREE.Euler(rotation.x, rotation.y, rotation.z);
    const quaternion = new THREE.Quaternion().setFromEuler(euler);
    
    // Create box collider with rotation (half-extents: 1.0 wide, 1.0 tall, 1.0 deep = 2x2x2 total size)
    const colliderDesc = RAPIER.ColliderDesc.cuboid(1.0, 1.0, 1.0)
      .setRotation({ x: quaternion.x, y: quaternion.y, z: quaternion.z, w: quaternion.w })
      .setFriction(0.8)    // More friction
      .setRestitution(0.1); // Less bouncy
    const collider = physicsWorld.createCollider(colliderDesc, rigidBody);
    
    debugLog("Created dynamic box collision for chest");
    
    return { rigidBody, collider };
  });

  // Mesh collision factory that waits for GLTF to load
  physics.registerBodyFactory("isMeshCollider", (entity, { physicsWorld, RAPIER }) => {
    const { position } = entity.transform;
    const renderable = entity.renderable;
    
    // Get initial rotation from renderable component
    const rotation = entity.renderable?.rotation || { x: 0, y: 0, z: 0 };
    
    // Check if mesh is loaded
    if (!renderable.mesh) {
      debugLog("❌ Mesh not loaded yet for collision, skipping: " + entity.renderable.assetKey);
      return null; // Return null to try again later
    }
    
    debugLog("Creating mesh collision for: " + entity.renderable.assetKey);
    
    // Extract geometry from loaded GLTF mesh
    let vertices = null;
    let indices = null;
    
    renderable.mesh.traverse((child) => {
      if (child.isMesh && child.geometry && !vertices) {
        const geometry = child.geometry;
        
        // Apply scale transformation to vertices
        const scale = renderable.scale || 1;
        const tempVertices = geometry.attributes.position.array.slice();
        
        // Scale vertices if needed
        if (scale !== 1) {
          for (let i = 0; i < tempVertices.length; i += 3) {
            tempVertices[i] *= scale;     // x
            tempVertices[i + 1] *= scale; // y
            tempVertices[i + 2] *= scale; // z
          }
        }
        
        // Apply rotation to vertices if needed
        if (rotation.x !== 0 || rotation.y !== 0 || rotation.z !== 0) {
          const rotationMatrix = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rotation.x, rotation.y, rotation.z));
          for (let i = 0; i < tempVertices.length; i += 3) {
            const vertex = new THREE.Vector3(tempVertices[i], tempVertices[i + 1], tempVertices[i + 2]);
            vertex.applyMatrix4(rotationMatrix);
            tempVertices[i] = vertex.x;
            tempVertices[i + 1] = vertex.y;
            tempVertices[i + 2] = vertex.z;
          }
        }
        
        vertices = tempVertices;
        indices = geometry.index ? geometry.index.array.slice() : null;
        
      }
    });
    
    if (!vertices) {
      if (GAME_CONFIG.DEBUG) {
        console.warn("No geometry found in mesh for collision:", entity.renderable.assetKey);
        console.log("Mesh structure:", renderable.mesh);
      }
      return null;
    }
    
    // Create physics body without rotation (visual handles rotation)
    const bodyDesc = RAPIER.RigidBodyDesc.fixed().setTranslation(position.x, position.y, position.z);
    const rigidBody = physicsWorld.createRigidBody(bodyDesc);
    
    // Create trimesh collider from actual mesh geometry
    const colliderDesc = indices 
      ? RAPIER.ColliderDesc.trimesh(vertices, indices)
      : RAPIER.ColliderDesc.convexHull(vertices);
      
    const collider = physicsWorld.createCollider(colliderDesc, rigidBody);
    
    debugLog("Created mesh collision for: " + entity.renderable.assetKey);
    
    return { rigidBody, collider };
  });

  GAME_CONFIG.ENVIRONMENT_OBJECTS.forEach((objData, index) => {
    // Calculate terrain height at this position for ground alignment
    const terrainHeight = getTerrainHeight(terrain, objData.position.x, objData.position.z);
    
    // Determine collision parameters
    const isTree = objData.type.includes("tree");
    const isBuilding = objData.type.includes("building");
    const isRock = objData.type.includes("rock");
    const isChest = objData.type.includes("chest");
    const needsCollision = isTree || isBuilding || isRock || isChest;
    
    // Assets are perfectly aligned - place directly at terrain height  
    // For chests, lift physics center so 2x2x2 box bottom touches ground
    const spawnY = isChest ? terrainHeight + 1.0 : terrainHeight;
    
    debugLog(`✅ Placing ${objData.type} at (${objData.position.x}, ${spawnY}, ${objData.position.z}) - terrain at ${terrainHeight}`);
    
    const entityData = {
      // Tag for identification
      isEnvironmentObject: true,
      
      // Transform component with calculated position
      transform: createTransform(
        new THREE.Vector3(objData.position.x, spawnY, objData.position.z)
      ),
      
      // Renderable component using GLTF
      renderable: isChest ? 
        createGLTFWithScaling(objData.type, {
          position: { x: 0, y: -1.0, z: 0 }, // Force Y offset for chest
        }) :
        createGLTFWithScaling(objData.type, {
          position: { x: 0, y: 0, z: 0 }, // Reset to 0,0,0 - no offsets
        }),
    };
    
    // Add mesh collision for trees and buildings (static)
    if (needsCollision && !isChest) {
      entityData.isMeshCollider = true;
    }
    
    // Add box physics for chest (dynamic)
    if (isChest) {
      entityData.isDynamicBox = true;
    }
    
    // Create the environment object entity
    world.add(entityData);
  });

  debugLog(`✅ Created ${GAME_CONFIG.ENVIRONMENT_OBJECTS.length} environment objects`);
}