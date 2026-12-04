// @vitest-environment jsdom

import { describe, it, expect, vi } from "vitest";

import { MapView } from "../src/features/map/MapView";
import { RecipeView } from "../src/features/recipe/RecipeView";

import type {
  LocationStatus
} from "../src/features/map/types";

const statuses: LocationStatus[] = [
  {
    levelNumber: 1,
    name: "Pizza Park",
    unlocked: true,
    completed: false
  },
  {
    levelNumber: 2,
    name: "Seaside Pier",
    unlocked: false,
    completed: false
  },
  {
    levelNumber: 3,
    name: "City Square",
    unlocked: false,
    completed: false
  }
];

describe("Unified game practice navigation", () => {

  it("displays all three practice activities", () => {
    const root = document.createElement("div");

    const view = new MapView(root);

    view.render(statuses, vi.fn());

    expect(
      root.querySelectorAll(".map-practice-card")
    ).toHaveLength(3);
  });

  it.each([
    ["cutting", "Pizza Cutting"],
    ["recipe", "Recipe Scaling"],
    ["division", "Food Division"]
  ])("provides navigation to %s", (mode, title) => {
    const root = document.createElement("div");

    const view = new MapView(root);

    view.render(statuses, vi.fn());

    const link = root.querySelector(
      `a[href="?mode=${mode}"]`
    );

    expect(link).not.toBeNull();
    expect(link?.textContent).toContain(title);
  });

  it("preserves campaign level locking", () => {
    const root = document.createElement("div");
    const onSelect = vi.fn();

    const view = new MapView(root);

    view.render(statuses, onSelect);

    const buttons =
      root.querySelectorAll<HTMLButtonElement>(
        ".map-location"
      );

    expect(buttons).toHaveLength(3);

    expect(buttons[0].disabled).toBe(false);
    expect(buttons[1].disabled).toBe(true);
    expect(buttons[2].disabled).toBe(true);

    buttons[0].click();
    buttons[1].click();
    buttons[2].click();

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it("does not duplicate practice cards when redrawn", () => {
    const root = document.createElement("div");

    const view = new MapView(root);

    view.render(statuses, vi.fn());
    view.render(statuses, vi.fn());

    expect(
      root.querySelectorAll(".map-practice-card")
    ).toHaveLength(3);
  });

  it("returns to the map from recipe gameplay", () => {
    const root = document.createElement("div");

    const onMenu = vi.fn();

    const view = new RecipeView(root, {
      onAdd: vi.fn(),
      onRemove: vi.fn(),
      onCheck: vi.fn(),
      onNext: vi.fn(),
      onMenu,
      backLabel: "Back to Map"
    });

    view.render(
      {
        ingredient: "flour",
        numerator: 1,
        denominator: 4,
        multiplier: 3
      },
      0,
      6,
      null,
      1,
      5
    );

    const button =
      root.querySelector<HTMLButtonElement>(
        ".recipe-menu"
      )!;

    expect(button.textContent).toBe("Back to Map");

    button.click();

    expect(onMenu).toHaveBeenCalledTimes(1);
  });

  it("returns to the map from recipe completion", () => {
    const root = document.createElement("div");

    const onMenu = vi.fn();

    const view = new RecipeView(root, {
      onAdd: vi.fn(),
      onRemove: vi.fn(),
      onCheck: vi.fn(),
      onNext: vi.fn(),
      onMenu,
      backLabel: "Back to Map"
    });

    view.showFinished(vi.fn());

    const button =
      root.querySelector<HTMLButtonElement>(
        ".recipe-menu"
      )!;

    expect(button.textContent).toBe("Back to Map");

    button.click();

    expect(onMenu).toHaveBeenCalledTimes(1);
  });
});
