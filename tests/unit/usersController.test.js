/**
 * Unit tests for usersController
 * These are pure business-logic tests — no Node version dependency.
 * Should pass on both Node 20 and 22/24.
 */

// Isolate the in-memory store by re-requiring fresh each test
let usersController;

beforeEach(() => {
  jest.resetModules();
  usersController = require('../../server/controllers/usersController');
});

function mockRes() {
  const res = {
    _status: 200,
    _body: null,
    status(code) { this._status = code; return this; },
    json(data) { this._body = data; return this; },
  };
  return res;
}

describe('usersController.getAll', () => {
  test('returns all seeded users', () => {
    const req = {};
    const res = mockRes();
    usersController.getAll(req, res);
    expect(res._body.success).toBe(true);
    expect(Array.isArray(res._body.data)).toBe(true);
    expect(res._body.count).toBeGreaterThanOrEqual(3);
  });
});

describe('usersController.getById', () => {
  test('returns user when id exists', () => {
    const req = { params: { id: '1' } };
    const res = mockRes();
    usersController.getById(req, res);
    expect(res._body.success).toBe(true);
    expect(res._body.data.name).toBe('Alice Johnson');
  });

  test('returns 404 for unknown id', () => {
    const req = { params: { id: 'nonexistent' } };
    const res = mockRes();
    usersController.getById(req, res);
    expect(res._status).toBe(404);
    expect(res._body.success).toBe(false);
  });
});

describe('usersController.create', () => {
  test('creates a new user with valid data', () => {
    const req = { body: { name: 'Test User', email: 'test@example.com' } };
    const res = mockRes();
    usersController.create(req, res);
    expect(res._status).toBe(201);
    expect(res._body.success).toBe(true);
    expect(res._body.data.name).toBe('Test User');
    expect(res._body.data.id).toBeDefined();
  });

  test('returns 400 when name is missing', () => {
    const req = { body: { email: 'test@example.com' } };
    const res = mockRes();
    usersController.create(req, res);
    expect(res._status).toBe(400);
    expect(res._body.success).toBe(false);
  });

  test('returns 400 when email is missing', () => {
    const req = { body: { name: 'Test' } };
    const res = mockRes();
    usersController.create(req, res);
    expect(res._status).toBe(400);
  });
});

describe('usersController.update', () => {
  test('updates existing user', () => {
    const req = { params: { id: '2' }, body: { name: 'Bob Updated' } };
    const res = mockRes();
    usersController.update(req, res);
    expect(res._body.success).toBe(true);
    expect(res._body.data.name).toBe('Bob Updated');
  });

  test('returns 404 for unknown id', () => {
    const req = { params: { id: 'ghost' }, body: { name: 'X' } };
    const res = mockRes();
    usersController.update(req, res);
    expect(res._status).toBe(404);
  });
});

describe('usersController.remove', () => {
  test('deletes existing user', () => {
    const req = { params: { id: '3' } };
    const res = mockRes();
    usersController.remove(req, res);
    expect(res._body.success).toBe(true);
    expect(res._body.data.id).toBe('3');
  });

  test('returns 404 for unknown id', () => {
    const req = { params: { id: 'ghost' } };
    const res = mockRes();
    usersController.remove(req, res);
    expect(res._status).toBe(404);
  });
});
