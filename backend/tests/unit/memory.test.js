// tests/unit/memory.test.js

const {
  writeFragment,
  readFragment,
  writeFragmentData,
  readFragmentData,
  listFragments,
  deleteFragment,
} = require('../../src/model/data/memory/index');

describe('memory-index', () => {
  test('writeFragment() returns nothing', async () => {
    const fragment = { ownerId: 'a', id: 'b', value: 123 };
    const result = await writeFragment(fragment);
    expect(result).toBe(undefined);
  });

  test('readFragment() returns what we writeFragment()', async () => {
    const fragment = { ownerId: 'a', id: 'b', value: 123 };
    await writeFragment(fragment);
    const result = await readFragment('a', 'b');
    expect(result).toEqual(fragment);
  });

  test('readFragment() with incorrect id returns nothing', async () => {
    const fragment = { ownerId: 'a', id: 'b', value: 123 };
    await writeFragment(fragment);
    const result = await readFragment('a', 'c');
    expect(result).toBe(undefined);
  });

  test('writeFragmentData() returns nothing', async () => {
    const data = Buffer.from([1, 2, 3]);
    const result = await writeFragmentData('a', 'b', data);
    expect(result).toBe(undefined);
  });

  test('readFragmentData() returns what we writeFragmentData()', async () => {
    const data = Buffer.from([1, 2, 3]);
    await writeFragmentData('a', 'b', data);
    const result = await readFragmentData('a', 'b');
    expect(result).toEqual(data);
  });

  test('listFragments() returns empty array for new user', async () => {
    const result = await listFragments('new-user');
    expect(result).toEqual([]);
  });

  test('listFragments() returns array of fragment ids', async () => {
    const f1 = { ownerId: 'a', id: 'a', value: 1 };
    const f2 = { ownerId: 'a', id: 'b', value: 2 };
    await writeFragment(f1);
    await writeFragment(f2);

    const result = await listFragments('a');
    expect(Array.isArray(result)).toBe(true);
    // Sort the results to ensure order doesn't cause a failure
    expect(result.sort()).toEqual(['a', 'b']);
  });

  test('listFragments() returns array of expanded fragments', async () => {
    const f1 = { ownerId: 'c', id: 'a', value: 1 };
    const f2 = { ownerId: 'c', id: 'b', value: 2 };
    await writeFragment(f1);
    await writeFragment(f2);

    const result = await listFragments('c', true);
    expect(Array.isArray(result)).toBe(true);
    // Sort by id to ensure order doesn't cause a failure
    result.sort((a, b) => a.id.localeCompare(b.id));
    expect(result).toEqual([f1, f2]);
  });

  test('deleteFragment() removes metadata and data', async () => {
    const fragment = { ownerId: 'd', id: 'd', value: 1 };
    const data = Buffer.from([1]);

    await writeFragment(fragment);
    await writeFragmentData('d', 'd', data);

    await deleteFragment('d', 'd');

    const fResult = await readFragment('d', 'd');
    const dResult = await readFragmentData('d', 'd');

    expect(fResult).toBe(undefined);
    expect(dResult).toBe(undefined);
  });

  test('deleteFragment() throws if not found', () => {
    expect(() => deleteFragment('e', 'e')).rejects.toThrow();
  });
});
