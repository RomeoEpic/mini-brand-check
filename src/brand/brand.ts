import data from "./brand.json";

// De enige plek waar brand.json wordt ingelezen. De rest van de app importeert dit.
export const brand = data;

export type BrandColor = (typeof brand.colors)[number];
