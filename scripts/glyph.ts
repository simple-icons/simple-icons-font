import { svgPathBbox } from 'svg-path-bbox';
import SVGPath from 'svgpath';
import type { FontStyle } from './types.ts';

export const UNITS_PER_EM = 1200;
const CELL_WIDTH = UNITS_PER_EM / 2;
const VIEWBOX_SIZE = 24;
const UNITS_PER_PIXEL = UNITS_PER_EM / VIEWBOX_SIZE;

export const parseCodeMaxCells = (value: string | undefined) => {
  if (value === undefined) return Infinity;
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) {
    throw new Error('SI_FONT_CODE_MAX_CELLS must be a positive integer');
  }
  return Number(value);
};

const toFontPath = (path: typeof SVGPath) =>
  path
    .translate(0, -VIEWBOX_SIZE)
    .scale(UNITS_PER_PIXEL, -UNITS_PER_PIXEL)
    .round(6)
    .toString();

export const buildGlyph = (
  source: string,
  style: FontStyle,
  maxCells = Infinity,
) => {
  const path = SVGPath(source);
  if (style === 'Regular') {
    return { path: toFontPath(path), horizAdvX: UNITS_PER_EM };
  }

  // Fit and Code both start with the same height-based layout.
  const [x0, y0, x1, y1] = svgPathBbox(path);
  const height = y1 - y0;
  if (x1 - x0 > height) path.scale(VIEWBOX_SIZE / height);
  const [left, top] = svgPathBbox(path);
  path.translate(-left, -top);
  const [minX, minY, maxX, maxY] = svgPathBbox(path);
  const width = ((maxX - minX) / VIEWBOX_SIZE) * UNITS_PER_EM;
  if (style === 'Fit') {
    return { path: toFontPath(path), horizAdvX: width };
  }

  // Ignore floating-point noise at the midpoint between two half-em steps.
  const steps = Number((width / CELL_WIDTH).toFixed(4));
  const cells = Math.max(1, Math.round(steps));
  const horizAdvX = Math.min(cells, maxCells) * CELL_WIDTH;
  const scale = Math.min(1, horizAdvX / width);
  const paddingX = (horizAdvX - width * scale) / (2 * UNITS_PER_PIXEL);
  const paddingY = (VIEWBOX_SIZE - (maxY - minY) * scale) / 2;
  path.scale(scale).translate(paddingX, paddingY);
  return { path: toFontPath(path), horizAdvX };
};
