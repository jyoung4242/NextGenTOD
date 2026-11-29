// Content/WorldProps/index.ts
import { ContentRegistry } from "../ContentRegistry";
import { chest } from "./chest";
import { farmhouseBedProp } from "./farmhouse-bed";
import { stove } from "./stove";
import { table } from "./table";

export { farmhouseBedProp, stove };

export function registerWorldProps(registry: ContentRegistry): void {
  registry.registerWorldProp(farmhouseBedProp);
  registry.registerWorldProp(stove);
  registry.registerWorldProp(chest);
  registry.registerWorldProp(table);
}
