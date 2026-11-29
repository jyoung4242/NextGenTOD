// Content/WorldProps/chest.ts
import { WorldPropDefinition } from "../../GameTypes";

export const table: WorldPropDefinition = {
  id: "table",
  name: "table",
  facing: "north",
  sprite: {
    baseKey: "table",
    directions: 4,
    variants: {
      front: "table",
      back: "table",
      left: "table",
      right: "table",
    },
  },
  scale: 0.5,
  yOffset: 0.5,
  blocksMovement: true,
};
