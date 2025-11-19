// Game configuration constants
export const GAME_CONFIG = {
  // Debug settings
  DEBUG: false,  // Set to true to enable console logs
  
  // Player movement settings
  PLAYER: {
    WALK_SPEED: 5.0,
    RUN_SPEED: 8.0,
    JUMP_STRENGTH: 7.0,
    CAPSULE_RADIUS: 0.5,
    CAPSULE_HEIGHT: 1.5,
    SPAWN_POSITION: { x: -8, y: 4, z: -22 },
    SPAWN_HEIGHT_OFFSET: 1.5,  // Lowered for better water interaction
  },

  // Collectible settings
  COLLECTIBLES: {
    RADIUS: 0.5,
    HEIGHT_OFFSET: 1.0,
    TRIGGER_RADIUS: 1.5,
  },

  // Digraph game settings
  DIGRAPHS: {
    CONSONANT: ["ch", "sh", "th", "ph", "wh", "gh", "ck", "ng", "qu"],
    VOWEL: ["ai", "ay", "ea", "ee", "ie", "oa", "oo", "ou", "ow", "ue", "ui", "au", "aw", "ew", "oi", "oy"],
  },

  // Level configuration - now with 10 digraphs per level for MAXIMUM challenge!
  LEVELS: {
    CONSONANT: [
      { 
        name: "Consonant Level 1", 
        digraphs: ["ch", "sh", "th", "ph", "wh", "gh", "ck", "ng", "qu", "ch"], 
        positions: [
          { x: 6, z: 8 }, 
          { x: 0, z: -32 }, 
          { x: -14, z: -18 },
          { x: 20, z: -10 },
          { x: -25, z: 10 },
          { x: 10, z: -20 },
          { x: -30, z: -8 },
          { x: 28, z: 15 },
          { x: 5, z: -38 },
          { x: -12, z: 25 }
        ] 
      },
      { 
        name: "Consonant Level 2", 
        digraphs: ["ch", "sh", "th", "ph", "wh", "gh", "ck", "ng", "qu", "sh"], 
        positions: [
          { x: 10, z: 12 }, 
          { x: -5, z: -28 }, 
          { x: -20, z: -12 },
          { x: 25, z: -5 },
          { x: -30, z: 15 },
          { x: 5, z: -25 },
          { x: 32, z: 8 },
          { x: -35, z: -15 },
          { x: 12, z: -35 },
          { x: 22, z: 22 }
        ] 
      },
      { 
        name: "Consonant Level 3", 
        digraphs: ["ch", "sh", "th", "ph", "wh", "gh", "ck", "ng", "qu", "th"], 
        positions: [
          { x: 15, z: 5 }, 
          { x: -8, z: -35 }, 
          { x: -18, z: -22 },
          { x: 30, z: 0 },
          { x: -35, z: 20 },
          { x: 0, z: -30 },
          { x: 35, z: -12 },
          { x: -25, z: -25 },
          { x: 18, z: 20 },
          { x: -5, z: 30 }
        ] 
      }
    ],
    VOWEL: [
      { 
        name: "Vowel Level 1", 
        digraphs: ["ai", "ay", "ea", "ee", "ie", "oa", "oo", "ou", "ow", "ai"], 
        positions: [
          { x: 6, z: 8 }, 
          { x: 0, z: -32 }, 
          { x: -14, z: -18 },
          { x: 20, z: -10 },
          { x: -25, z: 10 },
          { x: 10, z: -20 },
          { x: -30, z: -8 },
          { x: 28, z: 15 },
          { x: 5, z: -38 },
          { x: -12, z: 25 }
        ] 
      },
      { 
        name: "Vowel Level 2", 
        digraphs: ["ue", "ui", "au", "aw", "ew", "oi", "oy", "ai", "ea", "ee"], 
        positions: [
          { x: 10, z: 12 }, 
          { x: -5, z: -28 }, 
          { x: -20, z: -12 },
          { x: 25, z: -5 },
          { x: -30, z: 15 },
          { x: 5, z: -25 },
          { x: 32, z: 8 },
          { x: -35, z: -15 },
          { x: 12, z: -35 },
          { x: 22, z: 22 }
        ] 
      },
      { 
        name: "Vowel Level 3", 
        digraphs: ["ie", "oa", "oo", "ou", "ow", "ue", "ui", "au", "aw", "ew"], 
        positions: [
          { x: 15, z: 5 }, 
          { x: -8, z: -35 }, 
          { x: -18, z: -22 },
          { x: 30, z: 0 },
          { x: -35, z: 20 },
          { x: 0, z: -30 },
          { x: 35, z: -12 },
          { x: -25, z: -25 },
          { x: 18, z: 20 },
          { x: -5, z: 30 }
        ] 
      }
    ]
  },

  // Current game state (loaded from sessionStorage if available)
  GAME_STATE: {
    currentSection: sessionStorage.getItem('currentSection') || "CONSONANT", // "CONSONANT" or "VOWEL"
    currentLevel: parseInt(sessionStorage.getItem('currentLevel') || '0'), // 0, 1, 2 for levels 1, 2, 3
  },

  // Camera settings
  CAMERA: {
    MIN_DISTANCE: 1,
    MAX_DISTANCE: 15,
    INITIAL_DISTANCE: 8,
    INITIAL_HEIGHT: 5,
    DAMPING_FACTOR: 0.05,
    LOOK_HEIGHT_OFFSET: 1, // How high above player to look
    SMOOTH_TIME: 0,
    INITIAL_OFFSET: { x: 0, y: 5, z: -8 },
    LOOK_OFFSET: { x: 0, y: 1, z: 0 },
    POINTER_LOCK: {
      ENABLED: true,
      TRIGGER: "click", // "click" | "keydown" | "manual"
      RELEASE: "esc", // "esc" | "keyup" | "manual"
    },
    MOUSE_SENSITIVITY: {
      LOOK: 1.0, // Mouse look sensitivity (rotation)
      ZOOM: 1.0, // Mouse-wheel zoom sensitivity
    },
  },

  // Physics settings
  PHYSICS: {
    GRAVITY: { x: 0.0, y: -9.81, z: 0.0 },
    CHARACTER_CONTROLLER_OFFSET: 0.01,  // Minimal collision offset
    AUTO_STEP_HEIGHT: 0.25,  // Allow climbing small steps
    AUTO_STEP_MIN_WIDTH: 0.1,
    SNAP_TO_GROUND_DISTANCE: 0,  // Disabled to debug positioning
    MAX_SLOPE_CLIMB_ANGLE: 45, // degrees
    MIN_SLOPE_SLIDE_ANGLE: 30, // degrees
  },

  // Terrain settings
  TERRAIN: {
    // Voxel world dimensions
    BLOCK_SIZE: 2,
    WIDTH: 50,
    DEPTH: 50,
    MAX_HEIGHT: 8,
    // Block types and visual properties
    BLOCK_TYPES: {
      AIR: 0,
      DIRT: 1,
      GRASS: 2,
      STONE: 3,
      SAND: 4,
      GRAVEL: 5,
      WATER: 6,
    },
    BLOCK_COLORS: {
      1: 0x8B4513, // Rich brown - dirt
      2: 0x228B22, // Forest green - more professional grass
      3: 0x708090, // Cool slate gray - stone  
      4: 0xDEB887, // Burlywood - more natural sand
      5: 0x696969, // Medium gray - gravel
      6: 0x4682B4, // Steel blue - more professional water
    },
    ROUGHNESS: 0.8,
    METALNESS: 0.1,
    // Procedural generation parameters
    HEIGHT_SCALE: 0.7,
    NOISE_SCALE: 0.05,
    NOISE_OCTAVES: 3,
    NOISE_PERSISTENCE: 0.3,
    NOISE_LACUNARITY: 1.8,
    NOISE_SEED: 12345,
    NOISE_AMPLITUDE: 0.6,
    WATER_LEVEL: 3,
  },

  // Rendering settings
  RENDERER: {
    ANTIALIAS: true,
  },

  // Lighting settings
  LIGHTING: {
    // Environment-based lighting (HDRI provides ambient)
    AMBIENT_COLOR: 0xffffff,
    AMBIENT_INTENSITY: 0.2, // Reduced since HDRI provides environment light
    DIRECTIONAL_COLOR: 0xfff5e6, // Warm sun color
    DIRECTIONAL_INTENSITY: 1.2, // Increased for Nintendo-style contrast
    DIRECTIONAL_POSITION: { x: 50, y: 100, z: 50 },
    
    // Additional lights for Nintendo-style vibrant look
    FILL_LIGHT: {
      color: 0x87ceeb, // Cool blue fill light
      intensity: 0.3,
      position: { x: -30, y: 50, z: -30 },
    },
    
    // Environment mapping
    ENVIRONMENT_INTENSITY: 1.0,
    ENVIRONMENT_ROTATION: 0,
  },

  // Shadow settings (shared between renderer and lighting)
  SHADOWS: {
    ENABLED: true,
    MAP_SIZE: 4096, // Higher resolution for cleaner shadows
    CAMERA_SIZE: 80, // Smaller area for better quality
    CAMERA_NEAR: 1,
    CAMERA_FAR: 200, // Reduced range to prevent artifacts
    SOFT_SHADOWS: true,
    BIAS: -0.0005, // Prevent shadow acne
    NORMAL_BIAS: 0.02, // Additional artifact prevention
  },

  // Scene settings
  SCENE: {
    FOV: 75,
    NEAR: 0.1,
    FAR: 2000,
  },

  // Skybox settings
  SKYBOX: {
    path: "https://play.rosebud.ai/assets/sky_28_2k.png?WFRr",
  },

  // Asset management
  assets: [
    // Characters
    { key: "characters/cube-male", url: "https://play.rosebud.ai/assets/Character_Male_1.gltf?i6PN" },
    
    // Environment Objects
    { key: "environment/tree1", url: "https://play.rosebud.ai/assets/Tree_1.gltf?aPtH" },
    { key: "environment/tree2", url: "https://play.rosebud.ai/assets/Tree_2.gltf?mAY3" },
    { key: "environment/tree3", url: "https://play.rosebud.ai/assets/Tree_3.gltf?FaEI" },
    { key: "environment/rock1", url: "https://play.rosebud.ai/assets/Rock1.gltf?K8On" },
    { key: "environment/rock2", url: "https://play.rosebud.ai/assets/Rock2.gltf?tJml" },
    { key: "environment/grass_big", url: "https://play.rosebud.ai/assets/Grass_Big.gltf?6hVu" },
    { key: "environment/flowers1", url: "https://play.rosebud.ai/assets/Flowers_1.gltf?CsTZ" },
    { key: "environment/bush", url: "https://play.rosebud.ai/assets/Bush.gltf?AI7Q" },
    
    // Treasure assets
    { key: "environment/key", url: "https://play.rosebud.ai/assets/Key.gltf?ZChq" },
    { key: "environment/chest_closed", url: "https://play.rosebud.ai/assets/Chest_Closed.gltf?LJCP" },
    
    // Buildings
    { key: "environment/building", url: "https://play.rosebud.ai/assets/building.glb?SUxS" },
  ],

  // Asset scaling configuration
  ASSETS: {
    SCALING: {
      "characters/cube-male": { scale: 1.0, offsetY: -1.25 },
      "environment/tree1": { scale: 1.0, offsetY: 0 },
      "environment/tree2": { scale: 1.0, offsetY: 0 },
      "environment/tree3": { scale: 1.0, offsetY: 0 },
      "environment/rock1": { scale: 1.0, offsetY: 0 },
      "environment/rock2": { scale: 1.0, offsetY: 0 },
      "environment/grass_big": { scale: 1.0, offsetY: 0 },
      "environment/flowers1": { scale: 1.0, offsetY: 0 },
      "environment/bush": { scale: 1.0, offsetY: 0 },
      "environment/key": { scale: 1.0, offsetY: 0 },
      "environment/chest_closed": { scale: 1.0, offsetY: -1.0, rotation: { x: 0, y: Math.PI * 3/4, z: 0 } },
      "environment/building": { scale: 9.0, offsetY: 0, rotation: { x: 0, y: Math.PI, z: 0 } },
    },
  },

  // World object positions
  ENVIRONMENT_OBJECTS: [
    // Trees scattered around the world for forest feel
    { type: "environment/tree1", position: { x: 28, z: 2 } },
    { type: "environment/tree2", position: { x: 33, z: 0 } },
    { type: "environment/tree3", position: { x: -26, z: -2 } },
    { type: "environment/tree1", position: { x: -32, z: -5 } },
    { type: "environment/tree2", position: { x: -20, z: -15 } },
    { type: "environment/tree3", position: { x: 0, z: 33 } },
    
    // Rocks for terrain variation
    { type: "environment/rock1", position: { x: -12, z: -18 } },
    { type: "environment/rock2", position: { x: -4, z: -26 } },
    { type: "environment/rock1", position: { x: -6, z: -20 } },
    { type: "environment/rock2", position: { x: -10, z: -24 } },
    { type: "environment/rock1", position: { x: 3, z: 3 } },
    
    // Nintendo-style colorful vegetation clusters
    { type: "environment/grass_big", position: { x: -5, z: -19 } },
    { type: "environment/flowers1", position: { x: -11, z: -25 } },
    { type: "environment/bush", position: { x: -3, z: -24 } },
    { type: "environment/grass_big", position: { x: -13, z: -20 } },
    { type: "environment/flowers1", position: { x: -7, z: -18 } },
    
    // Buildings
    { type: "environment/building", position: { x: 11, z: 4 } },
    
    // Chest
    { type: "environment/chest_closed", position: { x: -16, z: -16 } },
  ],

  // Collectible positions
  COLLECTIBLE_POSITIONS: [
    { x: 6, z: 8 },
    { x: 0, z: -32 },
    { x: -14, z: -18 },
  ],
};

export default GAME_CONFIG;