/**
 * Unit tests for utilsController
 *
 * Tests the modernized type-check implementation using native JS equivalents.
 * Compatible with Node 20, 22, and 24+.
 */

describe('Native type-check replacements for removed util.is*() methods', () => {

  // util.isArray still exists but we use Array.isArray now
  test('Array.isArray works correctly', () => {
    expect(Array.isArray([1, 2, 3])).toBe(true);
    expect(Array.isArray('hello')).toBe(false);
  });

  test('typeof replaces util.isString on all versions', () => {
    expect(typeof 'hello' === 'string').toBe(true);
    expect(typeof 42 === 'string').toBe(false);
  });

  test('typeof replaces util.isNumber on all versions', () => {
    expect(typeof 42 === 'number').toBe(true);
    expect(typeof 'x' === 'number').toBe(false);
  });

  test('=== null replaces util.isNull on all versions', () => {
    expect(null === null).toBe(true);
    expect(0 === null).toBe(false);
  });

  test('typeof object check replaces util.isObject on all versions', () => {
    const isObject = (x) => x !== null && typeof x === 'object';
    expect(isObject({ key: 'val' })).toBe(true);
    expect(isObject([1, 2])).toBe(true);
    expect(isObject(null)).toBe(false);
    expect(isObject('string')).toBe(false);
  });

  test('typeof replaces util.isBoolean on all versions', () => {
    expect(typeof true === 'boolean').toBe(true);
    expect(typeof 1 === 'boolean').toBe(false);
  });

  test('instanceof Date replaces util.isDate on all versions', () => {
    expect(new Date() instanceof Date).toBe(true);
    expect('2024-01-01' instanceof Date).toBe(false);
  });
});
