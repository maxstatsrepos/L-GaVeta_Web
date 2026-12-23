import { createBrowserRepository } from "./indexedDbRepository";
import type { IDatabaseRepository } from "./repository";

export function createRepository(): IDatabaseRepository {
  return createBrowserRepository();
}