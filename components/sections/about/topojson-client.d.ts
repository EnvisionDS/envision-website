// topojson-client ships without types; the globe only uses feature() to turn the world-atlas land into GeoJSON.
declare module "topojson-client" {
  export function feature(topology: unknown, object: unknown): unknown;
}
