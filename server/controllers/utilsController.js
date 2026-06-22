/**
 * utilsController.js
 *
 * Type-checking utility endpoint using native JavaScript equivalents.
 * Compatible with Node 20, 22, and 24+.
 *
 * The deprecated util.is*() methods (util.isString, isNumber, isNull,
 * isObject, isBoolean, isDate) were removed in Node 24.
 * Replaced with native JS equivalents.
 */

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

    const results = samples.map(({ value, label }) => ({
      label,
      isArray:   Array.isArray(value),
      isString:  typeof value === 'string',
      isNumber:  typeof value === 'number',
      isNull:    value === null,
      isObject:  value !== null && typeof value === 'object',
      isBoolean: typeof value === 'boolean',
      isDate:    value instanceof Date,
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
    });
  }
};

module.exports = { typeCheck };
