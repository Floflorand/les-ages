// Shift + Alt + F pour réaligner le code

import * as THREE from "./lib/three.module.js";
import { OrbitControls } from "./lib/OrbitControls.js";

// Dimensions du terrain
const gridWidth = 10;
const gridDepth = 10;

// Création de la scène
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// Création de la caméra
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(8, 8, 8);
camera.lookAt(0, 0, 0);

// Création du moteur de rendu
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(
  window.innerWidth,
  window.innerHeight
);

document.body.appendChild(renderer.domElement);

// Contrôles de la caméra
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

controls.target.set(0, 0, 0);
controls.update();

// Création du terrain
const geometry = new THREE.PlaneGeometry(
  gridWidth,
  gridDepth
);
const material = new THREE.MeshBasicMaterial({
  color: 0x5a9e45
});

const terrain = new THREE.Mesh(geometry, material);

// Un plan est vertical par défaut.
// On le tourne pour le placer horizontalement.
terrain.rotation.x = -Math.PI / 2;

scene.add(terrain);

// Grille de construction
const grid = new THREE.GridHelper(
  gridWidth,
  gridWidth
);

scene.add(grid);

// Détection des clics sur le terrain
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerStartX = 0;
let pointerStartY = 0;

// Mode de jeu : "construire" ou "demolir"
let currentMode = "construire";

const btnConstruire = document.getElementById("btn-construire");
const btnDemolir = document.getElementById("btn-demolir");

function setMode(mode) {

  currentMode = mode;

  btnConstruire.classList.toggle("actif", mode === "construire");
  btnDemolir.classList.toggle("actif", mode === "demolir");

  console.log("Mode :", mode);
}

btnConstruire.addEventListener("click", () => setMode("construire"));
btnDemolir.addEventListener("click", () => setMode("demolir"));

// Lumière ambiante
const ambientLight = new THREE.AmbientLight(
  0xffffff,
  1.5
);

scene.add(ambientLight);

// Lumière principale
const sunLight = new THREE.DirectionalLight(
  0xffffff,
  2
);

sunLight.position.set(5, 10, 5);

scene.add(sunLight);

// Cases occupées par les bâtiments
const occupiedCells = new Set();
const buildings = [];

// Types de bâtiments
const buildingTypes = {
  maison: {
    width: 1,
    depth: 1,
    height: 1,
    color: 0xc98b5b
  },

  grandeMaison: {
    width: 2,
    depth: 2,
    height: 1.5,
    color: 0x8b5a2b
  }
};

function getBuildingCells(type, gridX, gridZ) {

  const data = buildingTypes[type];
  const cells = [];

  for (let x = 0; x < data.width; x++) {
    for (let z = 0; z < data.depth; z++) {

      cells.push({
        x: gridX + x,
        z: gridZ + z
      });
    }
  }

  return cells;
}

function getBuildingAt(gridX, gridZ) {

  for (const building of buildings) {

    const cells = getBuildingCells(
      building.type,
      building.gridX,
      building.gridZ
    );

    for (const cell of cells) {

      if (cell.x === gridX && cell.z === gridZ) {
        return building;
      }
    }
  }

  return null;
}

function canBuild(type, gridX, gridZ) {

  const cells = getBuildingCells(type, gridX, gridZ);

  for (const cell of cells) {

    // La case sort du terrain
    if (
      cell.x < 0 ||
      cell.x >= gridWidth ||
      cell.z < 0 ||
      cell.z >= gridDepth
    ) {
      return false;
    }

    // La case est déjà occupée
    const key = `${cell.x},${cell.z}`;

    if (occupiedCells.has(key)) {
      return false;
    }
  }

  return true;
}

function occupyBuildingCells(type, gridX, gridZ) {

  const cells = getBuildingCells(type, gridX, gridZ);

  for (const cell of cells) {

    const key = `${cell.x},${cell.z}`;

    occupiedCells.add(key);
  }
}

function freeBuildingCells(type, gridX, gridZ) {

  const cells = getBuildingCells(type, gridX, gridZ);

  for (const cell of cells) {

    const key = `${cell.x},${cell.z}`;

    occupiedCells.delete(key);
  }
}

function createBuilding(type, gridX, gridZ) {
  if (!canBuild(type, gridX, gridZ)) {
    console.log("Construction impossible");
    return;
  }

  const data = buildingTypes[type];

  const geometry = new THREE.BoxGeometry(
    data.width - 0.2,
    data.height,
    data.depth - 0.2
  );

  const material = new THREE.MeshStandardMaterial({
    color: data.color
  });

  const building = new THREE.Mesh(
    geometry,
    material
  );

  building.position.set(
    gridX - gridWidth / 2 + data.width / 2,
    data.height / 2,
    gridZ - gridDepth / 2 + data.depth / 2
  );

  scene.add(building);

  buildings.push({
    type: type,
    gridX: gridX,
    gridZ: gridZ,
    mesh: building
  });

  occupyBuildingCells(type, gridX, gridZ);
}

function removeBuilding(gridX, gridZ) {

  const building = getBuildingAt(gridX, gridZ);

  if (building === null) {
    console.log("Aucun bâtiment à démolir");
    return;
  }

  // Retire l'objet 3D de la scène
  scene.remove(building.mesh);

  // Libère toutes les cases du bâtiment
  freeBuildingCells(
    building.type,
    building.gridX,
    building.gridZ
  );

  // Retire le bâtiment de la liste
  const index = buildings.indexOf(building);

  buildings.splice(index, 1);

  console.log("Bâtiment démoli");
}

// Sauvegarde locale
const SAVE_KEY = "les-ages-save";

function saveGame() {

  const data = buildings.map((building) => ({
    type: building.type,
    gridX: building.gridX,
    gridZ: building.gridZ
  }));

  localStorage.setItem(SAVE_KEY, JSON.stringify(data));

  console.log("Partie sauvegardée :", data.length, "bâtiment(s)");
}

function loadGame() {

  const json = localStorage.getItem(SAVE_KEY);

  // Aucune sauvegarde : nouvelle partie
  if (json === null) {
    console.log("Aucune sauvegarde, nouvelle partie");
    return;
  }

  try {

    const data = JSON.parse(json);

    for (const saved of data) {

      // Type de bâtiment inconnu : on l'ignore
      if (!buildingTypes[saved.type]) {
        console.log("Type inconnu ignoré :", saved.type);
        continue;
      }

      createBuilding(saved.type, saved.gridX, saved.gridZ);
    }

    console.log("Partie chargée :", buildings.length, "bâtiment(s)");

  } catch (error) {
    console.log("Sauvegarde illisible :", error);
  }
}

function onPointerDown(event) {

  pointerStartX = event.clientX;
  pointerStartY = event.clientY;
}

function onPointerUp(event) {
  // Seul le clic gauche (ou le doigt) déclenche une action
  if (event.button !== 0) {
    return;
  }

  const deltaX = event.clientX - pointerStartX;
  const deltaY = event.clientY - pointerStartY;

  const distance = Math.sqrt(
    deltaX * deltaX + deltaY * deltaY
  );

  // Si le pointeur a trop bougé,
  // c'était un déplacement de caméra.
  if (distance > 5) {
    return;
  }

  pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);

  const intersections = raycaster.intersectObject(terrain);

  if (intersections.length > 0) {

    const point = intersections[0].point;

    const gridX = Math.floor(
      point.x + gridWidth / 2
    );

    const gridZ = Math.floor(
      point.z + gridDepth / 2
    );

    console.log("Case :", gridX, gridZ);

    if (currentMode === "construire") {
      createBuilding("maison", gridX, gridZ);
    } else {
      removeBuilding(gridX, gridZ);
    }

    saveGame();

  }
}


renderer.domElement.addEventListener(
  "pointerdown",
  onPointerDown
);

renderer.domElement.addEventListener(
  "pointerup",
  onPointerUp
);

renderer.domElement.addEventListener(
  "contextmenu",
  (event) => event.preventDefault()
);

// Adaptation de la scène à la taille de l'écran
function onWindowResize() {

  camera.aspect =
    window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
}

window.addEventListener(
  "resize",
  onWindowResize
);

// Affichage de la scène
function animate() {
  controls.update();
  renderer.render(scene, camera);
}

loadGame();
renderer.setAnimationLoop(animate);