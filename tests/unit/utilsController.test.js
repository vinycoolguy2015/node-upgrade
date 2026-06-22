/**
 * Unit tests for utilsController
 *
 * On Node 20/22 → util.isString, isNumber, isNull, isObject etc. exist
 * On Node 24+   → most are removed (only util.isArray survives)
 *                 TypeError: util.isString is not a function
 */
const util = require('util');

const NODE_MAJOR = parseInt(process.version.replace('v', '').split('.')[0]);
const IS_NODE_24_PLUS = NODE_MAJOR >= 24;

describe('util legacy type-check methods (most removed in Node 24)', () => {

  // util.isArray is the one survivor — still present on Node 24
  test('util.isArray still exists on Node 24', () => {
    expect(typeof util.isArray).toBe('function');
  });

  test('util.isString removed on Node 24+', () => {
    if (IS_NODE_24_PLUS) {
      expect(util.isString).toBeUndefined();
    } else {
      expect(typeof util.isString).toBe('function');
    }
  });

  test('util.isNumber removed on Node 24+', () => {
    if (IS_NODE_24_PLUS) {
      expect(util.isNumber).toBeUndefined();
    } else {
      expect(typeof util.isNumber).toBe('function');
    }
  });

  test('util.isNull removed on Node 24+', () => {
    if (IS_NODE_24_PLUS) {
      expect(util.isNull).toBeUndefined();
    } else {
      expect(typeof util.isNull).toBe('function');
    }
  });

  test('util.isBoolean removed on Node 24+', () => {
    if (IS_NODE_24_PLUS) {
      expect(util.isBoolean).toBeUndefined();
    } else {
      expect(typeof util.isBoolean).toBe('function');
    }
  });

  test('util.isDate removed on Node 24+', () => {
    if (IS_NODE_24_PLUS) {
      expect(util.isDate).toBeUndefined();
    } else {
      expect(typeof util.isDate).toBe('function');
    }
  });

  test('util.isString returns correct value on Node 20/22', () => {
    if (IS_NODE_24_PLUS) {
      console.warn('SKIPPED: util.isString removed in Node 24. Use typeof x === "string".');
      return;
    }
    expect(util.isString('hello')).toBe(true);
    expect(util.isString(123)).toBe(false);
  });

  test('util.isNumber returns correct value on Node 20/22', () => {
    if (IS_NODE_24_PLUS) {
      console.warn('SKIPPED: util.isNumber removed in Node 24. Use typeof x === "number".');
      return;
    }
    expect(util.isNumber(42)).toBe(true);
    expect(util.isNumber('42')).toBe(false);
  });

  // Modern replacements — must pass on all versions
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
});
