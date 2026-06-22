/**
 * utilsController.js
 *
 * INTENTIONAL NODE 24 BREAK:
 * -------------------------------------------------------
 * Most util.is*() methods were deprecated since Node v4.
 * On Node 24 almost all of them are REMOVED:
 *
 *   util.isBoolean, isBuffer, isDate, isError, isFunction,
 *   isNull, isNullOrUndefined, isNumber, isObject, isPrimitive,
 *   isRegExp, isString, isSymbol, isUndefined
 *
 * NOTE: util.isArray still exists on Node 24 (not yet removed).
 *
 * On Node 20/22 → all exist and work (with deprecation warnings)
 * On Node 24+   → TypeError: util.isString is not a function (etc.)
 *
 * Fix: replace with native JS equivalents — see UPGRADE.md
 * -------------------------------------------------------
 */
const util = require('util');

const typeCheck = (req, res) => {
  try {
    const samples = [
      { value: [1, 2, 3],      label: 'array literal' },
      { value: 'hello world',  label: 'string' },
      { value: 42,             label: 'number' },
      { value: null,           label: 'null' },
      { value: { key: 'val' }, label: 'object' },
      { value: true,           label: 'boolean' },
      { value: new Date(),     label: 'date' },
    ];

    // ⚠️  BREAKS ON NODE 24 — util.isString, isNumber, isNull,
    //     isObject, isBoolean, isDate all removed in Node 24
    const results = samples.map(({ value, label }) => ({
      label,
      isArray:   util.isArray(value),    // still exists on Node 24
      isString:  util.isString(value),   // REMOVED on Node 24
      isNumber:  util.isNumber(value),   // REMOVED on Node 24
      isNull:    util.isNull(value),     // REMOVED on Node 24
      isObject:  util.isObject(value),   // REMOVED on Node 24
      isBoolean: util.isBoolean(value),  // REMOVED on Node 24
      isDate:    util.isDate(value),     // REMOVED on Node 24
    }));

    res.json({
      success: true,
      nodeVersion: process.version,
      data: results,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
      note: 'util.isString/isNumber/isNull/isObject/isBoolean/isDate removed in Node 24. Replace with typeof/=== checks.',
    });
  }
};

module.exports = { typeCheck };
