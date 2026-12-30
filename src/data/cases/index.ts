/* The case studies written so far, by their work entry's id. */
import type { CaseStoryData } from "./types";
import { transferLuxuryDriver } from "./transfer-luxury-driver";

const stories: Record<string, CaseStoryData> = {
  "transfer-luxury-driver": transferLuxuryDriver,
};

export const storyFor = (id: string): CaseStoryData | undefined => stories[id];
