import type { SubtractionOrder } from "../pizza/types";
import type { MapLocation } from "./types";
import { LEVEL_ORDERS } from "../game/orders";
import { buildWordProblemOrders } from "../wordProblems/wordProblemOrders";
import { createUnlikeDenominatorOrder } from "../pizza/CreateUnlikeDenominatorOrder";
import { UnlikeDenominatorOrderModel } from "../pizza/UnlikeDenominatorOrderModel";

/*
  The places on the food truck map, in the order they unlock.

  Level 1 reuses the orders the game already had (LEVEL_ORDERS).
  Level 2 starts with three orders in eighths, then two unlike-denominator orders.
  Level 3 uses the fraction word problems (US-12), built by buildWordProblemOrders().

  To add a new place, add it to the end of this list with the next level number.
*/
export const MAP_LOCATIONS: MapLocation[] = [
  {
    levelNumber: 1,
    name: "Pizza Park",
    orders: LEVEL_ORDERS,
  },
  {
    levelNumber: 2,
    name: "Seaside Pier",
    orders: [
      { customerName: "Noah", denominator: 8, firstNumerator: 3, secondNumerator: 2, numerator: 5 },
      { customerName: "Zoe", denominator: 8, initialNumerator: 7, subtractNumerator: 4, numerator: 3 } as SubtractionOrder,
      { customerName: "Eli", denominator: 8, firstNumerator: 4, secondNumerator: 3, numerator: 7 },
      {
        customerName: "Lily",
        ...new UnlikeDenominatorOrderModel(
          createUnlikeDenominatorOrder("subtraction", 3, 4, 1, 6),
        ).getCommonOrder(),
      },
      {
        customerName: "Max",
        ...new UnlikeDenominatorOrderModel(
          createUnlikeDenominatorOrder("addition", 1, 3, 1, 2),
        ).getCommonOrder(),
      },
    ],
  },
  {
    levelNumber: 3,
    name: "City Square",
    orders: buildWordProblemOrders(),
  },
];
