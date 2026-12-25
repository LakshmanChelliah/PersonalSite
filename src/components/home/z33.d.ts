export type Model = { P: number[][]; N: number[][]; M: number[] };
export function buildZ33(): Model;
export function renderAscii(
  model: Model,
  width: number,
  height: number,
  yaw: number,
  pitch: number,
): string;
