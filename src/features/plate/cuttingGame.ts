import { PlateModel } from "./PlateModel";
import { PlateController } from "./PlateController";
import { PlateView } from "./PlateView";
import { CUTTING_ORDERS } from "./cuttingOrders";
import { denomToWord } from "../../shared/denomToWord";

import "./cuttingGame.css";

export function startCuttingGame(app: HTMLElement): void {
  app.innerHTML = `
    <div class="cutting-page">

      <header class="cutting-header">
        <a href="./" class="cutting-logo">
          🍕 Fraction Food Truck
        </a>

        <span class="cutting-topic">
          Equivalent Fractions
        </span>

        <a href="?mode=map" class="cutting-back">
          Back to Map
        </a>
      </header>

      <main class="cutting-main">

        <section class="cutting-heading">
          <h1>Let's cut some pizza!</h1>

          <p>
            Cut your pizza into equal slices
            and explore equivalent fractions.
          </p>
        </section>

        <section class="cutting-card">

          <p id="cutting-prompt"
             class="cutting-prompt">
          </p>

          <p class="cutting-instructions">
            Use the arrows to change the size of
            your slices. Drag slices onto the plate
            to make the requested fraction.
          </p>

          <div id="cutting-plate"
               class="cutting-plate">
          </div>

          <div class="cutting-controls">

            <div class="cutting-selected">

              <span>On your plate</span>

              <span class="cutting-fraction">

                <span id="cutting-numerator"
                      class="cutting-fraction-numerator">
                  0
                </span>

                <span class="cutting-denominator-row">

                  <button
                    id="cutting-cut-left"
                    class="cutting-cut"
                    type="button"
                    aria-label="Bigger slices">
                    ◀
                  </button>

                  <span id="cutting-denominator">
                    0
                  </span>

                  <button
                    id="cutting-cut-right"
                    class="cutting-cut"
                    type="button"
                    aria-label="Smaller slices">
                    ▶
                  </button>

                </span>
              </span>
            </div>

            <div class="cutting-buttons">

              <button
                id="cutting-hint"
                class="cutting-secondary"
                type="button">
                Hint
              </button>

              <button
                id="cutting-next"
                class="cutting-secondary"
                type="button"
                disabled>
                Next Order
              </button>

              <button
                id="cutting-check"
                class="cutting-primary"
                type="button">
                Check Order
              </button>

            </div>
          </div>

          <p id="cutting-result"
             class="cutting-result"
             role="status">
          </p>

        </section>
      </main>
    </div>
  `;

  const prompt = element("cutting-prompt");
  const numerator = element("cutting-numerator");
  const denominator = element("cutting-denominator");

  const cutLeft = element(
    "cutting-cut-left"
  ) as HTMLButtonElement;

  const cutRight = element(
    "cutting-cut-right"
  ) as HTMLButtonElement;

  const nextButton = element(
    "cutting-next"
  ) as HTMLButtonElement;

  const checkButton = element(
    "cutting-check"
  ) as HTMLButtonElement;

  const hintButton = element(
    "cutting-hint"
  ) as HTMLButtonElement;

  const result = element("cutting-result");

  const model = new PlateModel(
    CUTTING_ORDERS[0].denominator
  );

  const view = new PlateView("cutting-plate");
  const controller = new PlateController();

  controller.setModel(model);
  controller.setView(view);
  view.setController(controller);

  let index = 0;
  let solved = false;

  function refresh(): void {
    numerator.textContent = String(
      controller.getSlicesOnPlate()
    );

    denominator.textContent = String(
      controller.getDenominator()
    );

    cutLeft.disabled =
      !controller.canStepDenominator(-1);

    cutRight.disabled =
      !controller.canStepDenominator(1);

    nextButton.disabled = !solved;
  }

  function showFeedback(
    message: string,
    type: "correct" | "incorrect" | "hint"
  ): void {
    result.textContent = message;
    result.dataset.result = type;
  }

  controller.setOnSliceCountChanged(() => {
    solved = false;
    result.textContent = "";
    delete result.dataset.result;
    refresh();
  });

  cutLeft.addEventListener("click", () => {
    controller.stepDenominator(-1);
  });

  cutRight.addEventListener("click", () => {
    controller.stepDenominator(1);
  });

  function beginOrder(): void {
    const order = CUTTING_ORDERS[index];

    solved = false;

    prompt.textContent =
      `Order ${index + 1} of ${CUTTING_ORDERS.length}: ` +
      `Put ${order.numerator}/${order.denominator} ` +
      `of a pizza on your plate, using ` +
      `${denomToWord(order.targetDenominator, true)}.`;

    result.textContent = "";
    delete result.dataset.result;

    nextButton.textContent =
      index === CUTTING_ORDERS.length - 1
        ? "Finish Practice"
        : "Next Order";

    controller.startCuttingOrder(order);

    refresh();
  }

  checkButton.addEventListener("click", () => {
    solved = controller.isAnswerValid();

    if (solved) {
      showFeedback(
        "Perfect pizza, chef! You made an equivalent fraction.",
        "correct"
      );
    } else {
      showFeedback(
        "Not quite! Check your slice size and the amount on your plate.",
        "incorrect"
      );
    }

    refresh();
  });

  hintButton.addEventListener("click", () => {
    const order = CUTTING_ORDERS[index];

    const targetNumerator =
      order.numerator *
      order.targetDenominator /
      order.denominator;

    showFeedback(
      `${order.numerator}/${order.denominator} is ` +
      `equivalent to ` +
      `${targetNumerator}/${order.targetDenominator}. ` +
      `Try making ${targetNumerator} slices out of ` +
      `${order.targetDenominator} equal pieces.`,
      "hint"
    );
  });

  nextButton.addEventListener("click", () => {
    if (!solved) return;

    index++;

    if (index >= CUTTING_ORDERS.length) {
      showFinished();
      return;
    }

    beginOrder();
  });

  function showFinished(): void {
    app.innerHTML = `
      <div class="cutting-page">

        <main class="cutting-main">

          <section class="cutting-card cutting-finished">

            <div class="cutting-celebration">
              🎉
            </div>

            <h1>Great job, chef!</h1>

            <p>
              You completed all the equivalent
              fraction orders.
            </p>

            <p>
              ${CUTTING_ORDERS.length} of
              ${CUTTING_ORDERS.length} orders completed!
            </p>

            <div class="cutting-finished-actions">

              <button
                id="cutting-restart"
                class="cutting-primary"
                type="button">
                Play Again
              </button>

              <a
                href="?mode=map"
                class="cutting-secondary cutting-map-link">
                Back to Map
              </a>

            </div>

          </section>
        </main>
      </div>
    `;

    element("cutting-restart").addEventListener(
      "click",
      () => window.location.reload()
    );
  }

  beginOrder();
}

function element(id: string): HTMLElement {
  const found = document.getElementById(id);

  if (!found) {
    throw new Error("Missing element: " + id);
  }

  return found;
}
