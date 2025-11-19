// Level management and progression system
import { GAME_CONFIG } from "./config.js";

/**
 * Initialize level selection handlers
 * Note: Event listeners are now attached in the UI factory
 */
export function initLevelSelection(world, eventBus) {
  // No longer needed - event listeners are in digraphUI.js
  if (GAME_CONFIG.DEBUG) console.log("✨ Level selection handlers ready");
}

/**
 * Start a level
 */
export function startLevel(world, eventBus, section, level) {
  // Update game state
  GAME_CONFIG.GAME_STATE.currentSection = section;
  GAME_CONFIG.GAME_STATE.currentLevel = level;

  // Mark that a level has been selected
  sessionStorage.setItem('levelSelected', 'true');
  sessionStorage.setItem('currentSection', section);
  sessionStorage.setItem('currentLevel', level.toString());

  // Remove level selection UI
  const levelSelectionEntities = world.with('isLevelSelection');
  levelSelectionEntities.forEach(entity => {
    if (entity.renderable?.mesh?.domElement) {
      entity.renderable.mesh.domElement.remove();
    }
    world.remove(entity);
  });

  // Reload the page to restart with new level
  window.location.reload();
}

/**
 * Handle level completion
 */
export function handleLevelComplete(world, eventBus) {
  setTimeout(() => {
    const nextLevelBtn = document.getElementById('nextLevelBtn');
    const menuBtn = document.getElementById('menuBtn');

    if (nextLevelBtn) {
      nextLevelBtn.addEventListener('click', () => {
        const currentSection = GAME_CONFIG.GAME_STATE.currentSection;
        const currentLevel = GAME_CONFIG.GAME_STATE.currentLevel;
        
        if (currentLevel < 2) {
          startLevel(world, eventBus, currentSection, currentLevel + 1);
        }
      });
    }

    if (menuBtn) {
      menuBtn.addEventListener('click', () => {
        // Clear session and show level selection
        sessionStorage.clear();
        window.location.reload();
      });
    }
  }, 100);
}

/**
 * Setup level manager system
 */
export function setupLevelManager(world, { eventBus }) {
  // Check if we have a level selected
  const hasSelectedLevel = sessionStorage.getItem('levelSelected');
  
  if (!hasSelectedLevel) {
    // No level selected yet, skip collection tracking
    if (GAME_CONFIG.DEBUG) console.log("✨ Level manager waiting for level selection");
    return;
  }

  // Listen for digraph collection to check level completion
  let collectedCount = 0;
  const section = GAME_CONFIG.GAME_STATE.currentSection;
  const levelIndex = GAME_CONFIG.GAME_STATE.currentLevel;
  const totalDigraphs = GAME_CONFIG.LEVELS[section][levelIndex].digraphs.length;

  eventBus.on('digraph-collected', () => {
    collectedCount++;
    if (collectedCount === totalDigraphs) {
      handleLevelComplete(world, eventBus);
    }
  });

  if (GAME_CONFIG.DEBUG) console.log("✨ Level manager initialized");
}
