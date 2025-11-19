// Digraph learning game UI system
import * as THREE from "three";
import { GAME_CONFIG } from "./config.js";

/**
 * Level selection mesh factory
 */
function levelSelectionFactory(entity) {
  const container = document.createElement('div');
  Object.assign(container.style, {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: '2000',
    userSelect: 'none',
    fontFamily: 'Arial, sans-serif',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '40px',
    borderRadius: '20px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    maxWidth: '600px',
    width: '90%'
  });

  container.innerHTML = `
    <h1 style="margin: 0 0 30px 0; color: white; text-align: center; font-size: 36px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
      Aboodi's Digraph Game
    </h1>
    
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
      <button id="consonantBtn" style="
        padding: 20px;
        font-size: 20px;
        font-weight: bold;
        border: none;
        border-radius: 15px;
        cursor: pointer;
        background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
        color: white;
        box-shadow: 0 8px 15px rgba(0,0,0,0.2);
        transition: transform 0.2s, box-shadow 0.2s;
      " onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 12px 20px rgba(0,0,0,0.3)'" 
         onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 8px 15px rgba(0,0,0,0.2)'">
        🔤 Consonant<br>Digraphs
      </button>
      
      <button id="vowelBtn" style="
        padding: 20px;
        font-size: 20px;
        font-weight: bold;
        border: none;
        border-radius: 15px;
        cursor: pointer;
        background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
        color: white;
        box-shadow: 0 8px 15px rgba(0,0,0,0.2);
        transition: transform 0.2s, box-shadow 0.2s;
      " onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 12px 20px rgba(0,0,0,0.3)'" 
         onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 8px 15px rgba(0,0,0,0.2)'">
        🎵 Vowel<br>Digraphs
      </button>
    </div>

    <div id="levelButtons" style="display: none;">
      <h2 style="color: white; text-align: center; margin-bottom: 20px;" id="sectionTitle"></h2>
      <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
        <button class="levelBtn" data-level="0" style="
          padding: 15px 30px;
          font-size: 18px;
          font-weight: bold;
          border: 3px solid white;
          border-radius: 10px;
          cursor: pointer;
          background: rgba(255,255,255,0.2);
          color: white;
          transition: all 0.2s;
        " onmouseover="this.style.background='rgba(255,255,255,0.4)'" 
           onmouseout="this.style.background='rgba(255,255,255,0.2)'">
          Level 1
        </button>
        <button class="levelBtn" data-level="1" style="
          padding: 15px 30px;
          font-size: 18px;
          font-weight: bold;
          border: 3px solid white;
          border-radius: 10px;
          cursor: pointer;
          background: rgba(255,255,255,0.2);
          color: white;
          transition: all 0.2s;
        " onmouseover="this.style.background='rgba(255,255,255,0.4)'" 
           onmouseout="this.style.background='rgba(255,255,255,0.2)'">
          Level 2
        </button>
        <button class="levelBtn" data-level="2" style="
          padding: 15px 30px;
          font-size: 18px;
          font-weight: bold;
          border: 3px solid white;
          border-radius: 10px;
          cursor: pointer;
          background: rgba(255,255,255,0.2);
          color: white;
          transition: all 0.2s;
        " onmouseover="this.style.background='rgba(255,255,255,0.4)'" 
           onmouseout="this.style.background='rgba(255,255,255,0.2)'">
          Level 3
        </button>
      </div>
      <button id="backBtn" style="
        margin-top: 20px;
        padding: 10px 20px;
        font-size: 16px;
        border: 2px solid white;
        border-radius: 8px;
        cursor: pointer;
        background: rgba(0,0,0,0.3);
        color: white;
        display: block;
        margin-left: auto;
        margin-right: auto;
      ">← Back</button>
    </div>
  `;

  document.body.appendChild(container);

  // Attach event listeners immediately
  setTimeout(() => {
    let selectedSection = null;
    
    const consonantBtn = document.getElementById('consonantBtn');
    const vowelBtn = document.getElementById('vowelBtn');
    const levelButtons = document.getElementById('levelButtons');
    const sectionTitle = document.getElementById('sectionTitle');
    const backBtn = document.getElementById('backBtn');

    if (consonantBtn) {
      consonantBtn.addEventListener('click', () => {
        selectedSection = 'CONSONANT';
        sectionTitle.textContent = '🔤 Choose a Consonant Digraph Level';
        consonantBtn.parentElement.style.display = 'none';
        levelButtons.style.display = 'block';
      });
    }

    if (vowelBtn) {
      vowelBtn.addEventListener('click', () => {
        selectedSection = 'VOWEL';
        sectionTitle.textContent = '🎵 Choose a Vowel Digraph Level';
        vowelBtn.parentElement.style.display = 'none';
        levelButtons.style.display = 'block';
      });
    }

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        levelButtons.style.display = 'none';
        consonantBtn.parentElement.style.display = 'grid';
      });
    }

    // Level selection buttons
    const levelBtns = document.querySelectorAll('.levelBtn');
    levelBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const level = parseInt(btn.dataset.level);
        if (selectedSection) {
          // Store selection and reload
          sessionStorage.setItem('levelSelected', 'true');
          sessionStorage.setItem('currentSection', selectedSection);
          sessionStorage.setItem('currentLevel', level.toString());
          window.location.reload();
        }
      });
    });
  }, 100);

  // Return dummy object
  const dummyObject = new THREE.Object3D();
  dummyObject.visible = false;
  dummyObject.domElement = container;
  return dummyObject;
}

/**
 * Progress UI mesh factory
 */
function progressUIFactory(entity) {
  const container = document.createElement('div');
  Object.assign(container.style, {
    position: 'fixed',
    top: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: '1000',
    userSelect: 'none',
    fontFamily: 'Arial, sans-serif',
    background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
    padding: '15px 30px',
    borderRadius: '15px',
    border: '3px solid white',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  });

  const { section, level, collected, total } = entity.isProgressUI;
  const levelData = GAME_CONFIG.LEVELS[section][level];
  const isVowel = section === "VOWEL";
  
  container.innerHTML = `
    <div style="text-align: center; color: white; pointer-events: none;">
      <div style="font-size: 18px; font-weight: bold; margin-bottom: 5px;">
        ${isVowel ? '🎵' : '🔤'} ${levelData.name}
      </div>
      <div style="font-size: 24px; font-weight: bold; color: ${isVowel ? '#ff6b6b' : '#4ecdc4'};">
        Digraphs: ${collected}/${total}
      </div>
    </div>
    <button id="menuReturnBtn" style="
      padding: 10px 20px;
      font-size: 14px;
      font-weight: bold;
      border: 2px solid white;
      border-radius: 8px;
      cursor: pointer;
      background: rgba(255,255,255,0.2);
      color: white;
      transition: all 0.2s;
      pointer-events: auto;
    " onmouseover="this.style.background='rgba(255,255,255,0.4)'" 
       onmouseout="this.style.background='rgba(255,255,255,0.2)'">
      🏠 Menu
    </button>
  `;

  document.body.appendChild(container);

  // Add event listener for menu button
  setTimeout(() => {
    const menuReturnBtn = document.getElementById('menuReturnBtn');
    if (menuReturnBtn) {
      menuReturnBtn.addEventListener('click', () => {
        sessionStorage.clear();
        window.location.reload();
      });
    }
  }, 100);

  const dummyObject = new THREE.Object3D();
  dummyObject.visible = false;
  dummyObject.domElement = container;
  return dummyObject;
}

/**
 * Collection feedback mesh factory
 */
function collectionFeedbackFactory(entity) {
  const { digraph } = entity.isCollectionFeedback;
  const isVowel = GAME_CONFIG.DIGRAPHS.VOWEL.includes(digraph);
  
  const container = document.createElement('div');
  Object.assign(container.style, {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%) scale(0)',
    zIndex: '1500',
    userSelect: 'none',
    pointerEvents: 'none',
    fontFamily: 'Arial, sans-serif',
    fontSize: '80px',
    fontWeight: 'bold',
    color: 'white',
    textShadow: '0 0 20px rgba(0,0,0,0.5)',
    animation: 'collectPop 0.6s ease-out forwards'
  });

  container.textContent = digraph;

  // Add CSS animation
  if (!document.getElementById('collection-feedback-styles')) {
    const style = document.createElement('style');
    style.id = 'collection-feedback-styles';
    style.textContent = `
      @keyframes collectPop {
        0% { transform: translate(-50%, -50%) scale(0) rotate(0deg); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.5) rotate(360deg); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(0) rotate(720deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(container);

  // Auto-remove after animation
  setTimeout(() => {
    container.remove();
  }, 600);

  const dummyObject = new THREE.Object3D();
  dummyObject.visible = false;
  dummyObject.domElement = container;
  return dummyObject;
}

/**
 * Victory UI mesh factory
 */
function levelCompleteFactory(entity) {
  const { section, level } = entity.isLevelComplete;
  const levelData = GAME_CONFIG.LEVELS[section][level];
  const isLastLevel = level === 2;
  const isVowel = section === "VOWEL";

  const container = document.createElement('div');
  Object.assign(container.style, {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: '2000',
    userSelect: 'none',
    fontFamily: 'Arial, sans-serif',
    background: `linear-gradient(135deg, ${isVowel ? '#ff6b6b' : '#4ecdc4'} 0%, ${isVowel ? '#ee5a6f' : '#44a08d'} 100%)`,
    padding: '40px',
    borderRadius: '20px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    textAlign: 'center',
    maxWidth: '500px'
  });

  container.innerHTML = `
    <h1 style="margin: 0 0 20px 0; color: white; font-size: 48px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
      🎉 Level Complete!
    </h1>
    <div style="color: white; font-size: 24px; margin-bottom: 30px;">
      You collected all digraphs in<br><strong>${levelData.name}</strong>
    </div>
    <div style="display: flex; gap: 15px; justify-content: center;">
      ${!isLastLevel ? `
        <button id="nextLevelBtn" style="
          padding: 15px 30px;
          font-size: 20px;
          font-weight: bold;
          border: 3px solid white;
          border-radius: 10px;
          cursor: pointer;
          background: rgba(255,255,255,0.9);
          color: #333;
          transition: all 0.2s;
        " onmouseover="this.style.background='white'" 
           onmouseout="this.style.background='rgba(255,255,255,0.9)'">
          Next Level →
        </button>
      ` : ''}
      <button id="menuBtn" style="
        padding: 15px 30px;
        font-size: 20px;
        font-weight: bold;
        border: 3px solid white;
        border-radius: 10px;
        cursor: pointer;
        background: rgba(0,0,0,0.3);
        color: white;
        transition: all 0.2s;
      " onmouseover="this.style.background='rgba(0,0,0,0.5)'" 
         onmouseout="this.style.background='rgba(0,0,0,0.3)'">
        Main Menu
      </button>
    </div>
  `;

  document.body.appendChild(container);

  const dummyObject = new THREE.Object3D();
  dummyObject.visible = false;
  dummyObject.domElement = container;
  return dummyObject;
}

/**
 * Setup digraph UI system
 */
export function setupDigraphUI(world, { renderer, eventBus }) {
  // Register mesh factories
  renderer.registerMeshFactory("levelSelection", levelSelectionFactory);
  renderer.registerMeshFactory("progressUI", progressUIFactory);
  renderer.registerMeshFactory("collectionFeedback", collectionFeedbackFactory);
  renderer.registerMeshFactory("levelComplete", levelCompleteFactory);

  // Check if we need to show level selection (on first load)
  const hasSelectedLevel = sessionStorage.getItem('levelSelected');
  
  if (!hasSelectedLevel) {
    // Show level selection menu on first load
    setTimeout(() => {
      showLevelSelection(world, { renderer });
    }, 100);
    return; // Don't create progress UI yet
  }

  // Get current level info
  const section = GAME_CONFIG.GAME_STATE.currentSection;
  const level = GAME_CONFIG.GAME_STATE.currentLevel;
  const levelData = GAME_CONFIG.LEVELS[section][level];

  // Create progress UI
  const progressEntity = world.add({
    isProgressUI: {
      section,
      level,
      collected: 0,
      total: levelData.digraphs.length
    },
    renderable: {
      type: "progressUI",
      needsMesh: true
    }
  });

  // Listen for digraph collection
  eventBus.on("digraph-collected", ({ digraph }) => {
    if (progressEntity) {
      progressEntity.isProgressUI.collected++;

      // Update progress display
      if (progressEntity.renderable?.mesh?.domElement) {
        const { section, level, collected, total } = progressEntity.isProgressUI;
        const levelData = GAME_CONFIG.LEVELS[section][level];
        const isVowel = section === "VOWEL";
        
        progressEntity.renderable.mesh.domElement.innerHTML = `
          <div style="text-align: center; color: white; pointer-events: none;">
            <div style="font-size: 18px; font-weight: bold; margin-bottom: 5px;">
              ${isVowel ? '🎵' : '🔤'} ${levelData.name}
            </div>
            <div style="font-size: 24px; font-weight: bold; color: ${isVowel ? '#ff6b6b' : '#4ecdc4'};">
              Digraphs: ${collected}/${total}
            </div>
          </div>
          <button id="menuReturnBtn" style="
            padding: 10px 20px;
            font-size: 14px;
            font-weight: bold;
            border: 2px solid white;
            border-radius: 8px;
            cursor: pointer;
            background: rgba(255,255,255,0.2);
            color: white;
            transition: all 0.2s;
            pointer-events: auto;
          " onmouseover="this.style.background='rgba(255,255,255,0.4)'" 
             onmouseout="this.style.background='rgba(255,255,255,0.2)'">
            🏠 Menu
          </button>
        `;
        
        // Re-attach event listener after update
        setTimeout(() => {
          const menuReturnBtn = document.getElementById('menuReturnBtn');
          if (menuReturnBtn) {
            menuReturnBtn.addEventListener('click', () => {
              sessionStorage.clear();
              window.location.reload();
            });
          }
        }, 10);
      }

      // Show collection feedback
      world.add({
        isCollectionFeedback: { digraph },
        renderable: {
          type: "collectionFeedback",
          needsMesh: true
        }
      });

      // Check if level complete
      if (progressEntity.isProgressUI.collected === progressEntity.isProgressUI.total) {
        setTimeout(() => {
          world.add({
            isLevelComplete: { section, level },
            renderable: {
              type: "levelComplete",
              needsMesh: true
            }
          });
        }, 800);
      }
    }
  });

  if (GAME_CONFIG.DEBUG) console.log("✨ Digraph UI initialized");
}

/**
 * Show level selection menu
 */
export function showLevelSelection(world, { renderer }) {
  world.add({
    isLevelSelection: {},
    renderable: {
      type: "levelSelection",
      needsMesh: true
    }
  });
}
