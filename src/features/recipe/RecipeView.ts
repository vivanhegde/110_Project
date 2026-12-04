import type { Recipe, RecipeResult } from "./types";
import { cupText } from "./RecipeModel";

export interface RecipeHandlers {
  onAdd: () => void;
  onRemove: () => void;
  onCheck: () => void;
  onNext: () => void;
  onMenu?: () => void;
  backLabel?: string;
}

export class RecipeView {
  private root: HTMLElement;
  private card: HTMLElement;
  private handlers: RecipeHandlers;

  //The page gives the view a box to draw in and what to do when buttons are pressed
  public constructor(root: HTMLElement, handlers: RecipeHandlers) {
    this.root = root;
    this.card = root;
    this.handlers = handlers;
  }

  //Clears the screen and starts a fresh page with a card that everything is drawn into
  private startPage(): void {
    this.root.innerHTML = "";

    const page = document.createElement("div");
    page.className = "recipe-page";

    this.card = document.createElement("div");
    this.card.className = "recipe-card";

    page.appendChild(this.card);
    this.root.appendChild(page);
  }

  //Redraws the whole screen from the current recipe, scoops, and result
  public render(recipe: Recipe, scoops: number, maxScoops: number, result: RecipeResult | null, recipeNumber: number, totalRecipes: number): void {
    this.startPage();
    const scoopSize = `1/${recipe.denominator}`;

    const title = document.createElement("h1");
    title.textContent = "Recipe Scaling";
    this.card.appendChild(title);

    const progress = document.createElement("p");
    progress.className = "recipe-progress";
    progress.textContent = `Recipe ${recipeNumber} of ${totalRecipes}`;
    this.card.appendChild(progress);

    const prompt = document.createElement("p");
    prompt.className = "recipe-prompt";
    prompt.textContent =
      `The recipe needs ${recipe.numerator}/${recipe.denominator} cup of ${recipe.ingredient}. ` +
      `Make the recipe ${recipe.multiplier} times bigger!`;
    this.card.appendChild(prompt);

    //One measuring cup box for each scoop the student added
    const cups = document.createElement("div");
    cups.className = "recipe-cups";
    for (let i = 0; i < scoops; i++) {
      const cup = document.createElement("span");
      cup.className = "recipe-cup";
      cup.textContent = scoopSize + " cup";
      cups.appendChild(cup);
    }
    this.card.appendChild(cups);

    const total = document.createElement("p");
    total.className = "recipe-total";
    total.textContent = "You measured: " + cupText(scoops, recipe.denominator);
    this.card.appendChild(total);

    const solved = result !== null && result.type === "correct";

    const buttons = document.createElement("div");
    buttons.className = "recipe-buttons";

    if (solved) {
      buttons.appendChild(this.makeButton("recipe-next", "Next Recipe", this.handlers.onNext));
    } else {
      const addButton = this.makeButton("recipe-add", "+ Add " + scoopSize + " cup", this.handlers.onAdd);
      addButton.disabled = scoops >= maxScoops;
      buttons.appendChild(addButton);
      buttons.appendChild(this.makeButton("recipe-remove", "− Remove", this.handlers.onRemove));
      buttons.appendChild(this.makeButton("recipe-check", "Check", this.handlers.onCheck));
    }
    this.card.appendChild(buttons);

    if (result !== null) {
      const feedback = document.createElement("div");
      feedback.className = "recipe-feedback";
      feedback.dataset.result = result.type;

      const feedbackTitle = document.createElement("h2");
      feedbackTitle.textContent = result.title;
      feedback.appendChild(feedbackTitle);

      const message = document.createElement("p");
      message.className = "recipe-message";
      message.textContent = result.message;
      feedback.appendChild(message);

      if (result.hint) {
        const hint = document.createElement("p");
        hint.className = "recipe-hint";
        hint.textContent = "Hint: " + result.hint;
        feedback.appendChild(hint);
      }

      this.card.appendChild(feedback);
    }

    this.addMenuButton();
  }

  //Shown after the last recipe
  public showFinished(onPlayAgain: () => void): void {
    this.startPage();

    const title = document.createElement("h1");
    title.textContent = "All recipes done!";
    this.card.appendChild(title);

    const message = document.createElement("p");
    message.className = "recipe-prompt";
    message.textContent = "Great job, chef! You scaled every recipe.";
    this.card.appendChild(message);

    this.card.appendChild(this.makeButton("recipe-play-again", "Play Again", onPlayAgain));
    this.addMenuButton();
  }

  //Only shown when the game was opened from the main menu
  private addMenuButton(): void {
    if (this.handlers.onMenu) {
      this.card.appendChild(
        this.makeButton(
          "recipe-menu",
          this.handlers.backLabel ?? "Back to Menu",
          this.handlers.onMenu
        )
      );
    }
  }

  private makeButton(className: string, label: string, onClick: () => void): HTMLButtonElement {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    button.addEventListener("click", onClick);
    return button;
  }
}