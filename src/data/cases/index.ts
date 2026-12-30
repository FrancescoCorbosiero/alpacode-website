/* The case studies written so far, by their work entry's id. */
import type { CaseStoryData } from "./types";
import { cesanaAssicuratori } from "./cesana-assicuratori";
import { eternalFishingShop } from "./eternal-fishing-shop";
import { logisticaSanchez } from "./logistica-sanchez";
import { shoesClothingStore } from "./shoes-clothing-store";
import { tizianaGuerra } from "./tiziana-guerra";
import { transferLuxuryDriver } from "./transfer-luxury-driver";

const stories: Record<string, CaseStoryData> = {
  "transfer-luxury-driver": transferLuxuryDriver,
  "cesana-assicuratori": cesanaAssicuratori,
  "logistica-sanchez": logisticaSanchez,
  "eternal-fishing-shop": eternalFishingShop,
  "tiziana-guerra": tizianaGuerra,
  "shoes-clothing-store": shoesClothingStore,
};

export const storyFor = (id: string): CaseStoryData | undefined => stories[id];
