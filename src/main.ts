import { PlateView } from "./features/plate/PlateView";
import { PlateModel } from "./features/plate/PlateModel";
import { PlateController } from "./features/plate/PlateController";

import { startSubtractionGame } from "./features/pizza/SubtractionGame";
import { startAdditionGame } from "./features/pizza/AdditionGame";
import { startUnlikeDenominatorGame } from "./features/pizza/UnlikeDenominatorGame";

import { startGame } from "./features/game/GameScreen";
import { startRecipeGame } from "./features/recipe/RecipeGame";
import { startCuttingGame } from "./features/plate/cuttingGame";
import { startMapScreen } from "./features/map/MapScreen";
import { startProgressScreen } from "./features/progressStars/progressStarsScreen";
import { startDivisionGame } from "./features/division/DivisionGame";
import { startMenuScreen } from "./features/mainMenu/MenuScreen";

const app = document.getElementById("app");

if (!app) {
  throw new Error("App container not found");
}

const params = new URLSearchParams(window.location.search);
const mode = params.get("mode");
const practice = params.get("practice");

if (practice === "unlike") {
  // US-11: Unlike denominator practice
  startUnlikeDenominatorGame(app);

} else if (mode === "addition") {
  startAdditionGame(app);

} else if (mode === "subtraction") {
  startSubtractionGame(app);

} else if (mode === "recipe") {
  startRecipeGame(app, () => {
    window.location.href = "?mode=map";
  }, "Back to Map");

} else if (mode === "division") {
  startDivisionGame(app);

} else if (mode === "cutting") {
  startCuttingGame(app);

} else if (mode === "demo") {
  app.innerHTML = `
    <h1>Fraction Food Truck</h1>
    <p>Welcome to the pizza fraction game!</p>

    <p><a href="?mode=addition">Addition Practice</a></p>
    <p><a href="?mode=subtraction">Subtraction Practice</a></p>

    <div id="plate"></div>
  `;

  const denominator = 8;
  const view = new PlateView("plate");
  const model = new PlateModel(denominator);
  const controller = new PlateController();

  controller.setModel(model);
  controller.setView(view);
  view.setController(controller);

  controller.startOrder(denominator);
  
} else if (mode === "progress") {
  //The progress screen (US-8). Back goes to the main menu.
  startProgressScreen(app, () => startMenuScreen(app));

} else if (mode === "map") {
  startMapScreen(app, () => {
    window.location.href = "./";
  });

} else if (mode === "game") {
  // Skip the map and go straight to level 1
  startGame(app);

} else {
  // Default: open the main menu (US-8). Play goes to the food truck map.
  startMenuScreen(app);
}
