import assert from 'node:assert/strict';
import test from 'node:test';
import { svgPathBbox } from 'svg-path-bbox';
import * as icons from 'simple-icons';
import { buildGlyph, parseCodeMaxCells, UNITS_PER_EM } from './glyph.ts';

test('Every Code advance uses whole half-em steps and respects the limit', () => {
  const step = UNITS_PER_EM / 2;
  for (const icon of Object.values(icons)) {
    if (!('path' in icon)) continue;
    const glyph = buildGlyph(icon.path, 'Code');
    const cells = glyph.horizAdvX / step;
    assert.ok(Number.isInteger(cells) && cells >= 1, icon.slug);
    const capped = buildGlyph(icon.path, 'Code', 7);
    assert.equal(capped.horizAdvX, Math.min(cells, 7) * step, icon.slug);
    if (cells <= 7) assert.equal(capped.path, glyph.path, icon.slug);
  }
});

test('Code centers the outline without changing its proportions', () => {
  for (const [width, height, limit, expectedCells] of [
    [2, 24, Infinity, 1], // narrower than one cell
    [18, 24, Infinity, 2], // exactly halfway between steps
    [24, 6.400007, Infinity, 8], // bounding box noise near 7.5 steps
    [24, 9, Infinity, 5], // rounds down and scales to fit
    [24, 2, Infinity, 24], // no default limit
    [24, 2, 7, 7], // limited wordmark
  ] as const) {
    const source = `M1 2h${width}v${height}h-${width}Z`;
    const glyph = buildGlyph(source, 'Code', limit);
    assert.equal(glyph.horizAdvX, (expectedCells * UNITS_PER_EM) / 2);
    const [x0, y0, x1, y1] = svgPathBbox(glyph.path);
    assert.ok(x0 >= 0 && x1 <= glyph.horizAdvX);
    assert.ok(y0 >= 0 && y1 <= UNITS_PER_EM);
    assert.equal(x0 + x1, glyph.horizAdvX);
    assert.equal(y0 + y1, UNITS_PER_EM);
    assert.ok(Math.abs((x1 - x0) / (y1 - y0) - width / height) < 1e-6);
  }
});

test('The Code limit leaves Regular and Fit unchanged', () => {
  const source = 'M0 9H24V15H0Z';
  assert.equal(buildGlyph(source, 'Regular', 1).horizAdvX, UNITS_PER_EM);
  assert.equal(buildGlyph(source, 'Fit', 1).horizAdvX, 4 * UNITS_PER_EM);
  for (const style of ['Regular', 'Fit'] as const) {
    assert.deepEqual(buildGlyph(source, style, 1), buildGlyph(source, style));
  }
});

test('SI_FONT_CODE_MAX_CELLS accepts positive integers', () => {
  assert.equal(parseCodeMaxCells(undefined), Infinity);
  assert.equal(parseCodeMaxCells('7'), 7);
  for (const value of ['', '0', '-1', '1.5', '7px', 'Infinity', '1e2']) {
    assert.throws(() => parseCodeMaxCells(value), /SI_FONT_CODE_MAX_CELLS/);
  }
});
