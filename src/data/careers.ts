import { type CareerRole, type EngineeringBranch } from "@/types";
import { IT_CAREERS } from "./careers-it";
import { ECE_CAREERS } from "./careers-ece";

export const CAREERS_CATALOG: readonly CareerRole[] = [
  ...IT_CAREERS,
  ...ECE_CAREERS,
];

export const CAREER_BY_ID: ReadonlyMap<string, CareerRole> = new Map(
  CAREERS_CATALOG.map((career) => [career.id, career]),
);

export function getCareerById(id: string): CareerRole | undefined {
  return CAREER_BY_ID.get(id);
}

export function getCareersByBranch(branch: EngineeringBranch): CareerRole[] {
  return CAREERS_CATALOG.filter((career) => career.branch === branch);
}

export const CAREER_CATEGORIES: readonly string[] = Array.from(
  new Set(CAREERS_CATALOG.map((career) => career.category)),
).sort();

export { IT_CAREERS, ECE_CAREERS };
