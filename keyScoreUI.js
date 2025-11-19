// ECS-based key collection score display
import * as THREE from "three";
import { GAME_CONFIG } from "./config.js";

/**
 * Mesh factory for score display UI
 */
function scoreUIMeshFactory(entity) {
  
  // Add CSS animation if not already added
  if (!document.getElementById('score-ui-styles')) {
    const style = document.createElement('style');
    style.id = 'score-ui-styles';
    style.textContent = `
      @keyframes collect {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
      }
    `;
    document.head.appendChild(style);
  }
  
  const container = document.createElement('div');
  Object.assign(container.style, {
    position: 'fixed',
    top: '20px',
    right: '70px',
    zIndex: '1000',
    userSelect: 'none',
    pointerEvents: 'none',
    fontFamily: 'monospace',
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#FFFFFF',
    background: '#000000',
    padding: '8px 12px',
    border: '2px solid #FFFFFF',
    display: 'none' // Hidden in favor of new digraph UI
  });
  
  // Simple innerHTML approach
  const { currentKeys, totalKeys } = entity.isScoreUI;
  container.innerHTML = `Keys × <span style="color: #FFD700">${currentKeys}/${totalKeys}</span>`;
  
  document.body.appendChild(container);
  
  // Return empty THREE.js object to satisfy engine requirements
  // The actual UI is handled via DOM manipulation above
  const dummyObject = new THREE.Object3D();
  dummyObject.visible = false;
  dummyObject.domElement = container; // Store reference for updates
  return dummyObject;
}
/**
 * Victory message mesh factory
 */
function victoryUIMeshFactory(entity) {
  const victory = document.createElement('div');
  Object.assign(victory.style, {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontFamily: 'monospace',
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#FFFFFF',
    background: '#000000',
    padding: '20px 40px',
    border: '4px solid #FFFFFF',
    zIndex: '1001',
    textAlign: 'center'
  });
  
  victory.innerHTML = 'ALL KEYS COLLECTED!<br><span style="font-size: 20px; color: #FFD700;">YOU WIN!</span><br><span style="font-size: 16px; color: #888888;">Press ESC or SPACE to continue</span>';
  
  // Close handler
  const closeHandler = (e) => {
    if (e.key === 'Escape' || e.key === ' ') {
      victory.remove();
      document.removeEventListener('keydown', closeHandler);
    }
  };
  document.addEventListener('keydown', closeHandler);
  
  document.body.appendChild(victory);
  
  // Return empty THREE.js object to satisfy engine requirements
  // The actual UI is handled via DOM manipulation above
  const dummyObject = new THREE.Object3D();
  dummyObject.visible = false;
  dummyObject.domElement = victory; // Store reference for cleanup
  return dummyObject;
}

/**
 * Setup ECS-based score UI system
 */
export function setupKeyScoreUI(world, { renderer, eventBus }) {
  // Register mesh factories
  renderer.registerMeshFactory("scoreDisplay", scoreUIMeshFactory);
  renderer.registerMeshFactory("victoryMessage", victoryUIMeshFactory);
  
  // Create score display entity using proper ECS
  const scoreEntity = world.add({
    isScoreUI: { 
      currentKeys: 0, 
      totalKeys: GAME_CONFIG.COLLECTIBLE_POSITIONS.length 
    },
    renderable: {
      type: "scoreDisplay",
      needsMesh: true
    }
  });
  
  
  // Listen for key collected events - use direct reference to avoid ECS query issues
  eventBus.on("key-collected", () => {
    
    if (scoreEntity) {
      scoreEntity.isScoreUI.currentKeys++;
      
      // Update display by refreshing the DOM element
      if (scoreEntity.renderable && scoreEntity.renderable.mesh && scoreEntity.renderable.mesh.domElement) {
        const { currentKeys, totalKeys } = scoreEntity.isScoreUI;
        const domElement = scoreEntity.renderable.mesh.domElement;
        domElement.innerHTML = `Keys × <span style="color: #FFD700">${currentKeys}/${totalKeys}</span>`;
        
        // Add collection animation
        domElement.style.animation = 'none';
        domElement.offsetHeight; // Force reflow
        domElement.style.animation = 'collect 0.2s ease-out';
      }
      
      // Check for victory - create proper ECS entity
      if (scoreEntity.isScoreUI.currentKeys === scoreEntity.isScoreUI.totalKeys) {
        setTimeout(() => {
          world.add({
            isVictoryUI: {},
            renderable: {
              type: "victoryMessage",
              needsMesh: true
            }
          });
        }, 500);
      }
    }
  });
  
  // Listen for screen flash events (collision feedback)
  eventBus.on("screen-flash", ({ color, duration }) => {
    if (document.body) {
      const originalBg = document.body.style.backgroundColor;
      document.body.style.backgroundColor = color;
      setTimeout(() => {
        document.body.style.backgroundColor = originalBg;
      }, duration);
    }
  });
  
  if (GAME_CONFIG.DEBUG) console.log("✨ ECS Score UI initialized");
}

/**
 * ECS system to manage score UI updates
 */
export function updateKeyScore(world) {
  // Ensure score UI entity exists
  const scoreEntities = world.with("isScoreUI");
  if (scoreEntities.length === 0) {
    world.add({
      isScoreUI: { 
        currentKeys: 0, 
        totalKeys: GAME_CONFIG.COLLECTIBLE_POSITIONS.length 
      },
      renderable: {
        type: "scoreDisplay",
        needsMesh: true
      }
    });
  }
}