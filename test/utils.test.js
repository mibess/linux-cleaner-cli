import sinon from 'sinon';
import assert from 'assert';
import fs from 'fs/promises';
import { findFiles } from '../src/utils.js';

describe('findFiles', () => {
  let readdirStub;
  let statStub;

  beforeEach(() => {
    readdirStub = sinon.stub(fs, 'readdir');
    statStub = sinon.stub(fs, 'stat');
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should return an empty array for an empty directory', async () => {
    readdirStub.withArgs('/fake/dir').resolves([]);
    const files = await findFiles('/fake/dir');
    assert.deepStrictEqual(files, []);
  });

  it('should return a list of files in a flat directory', async () => {
    const fakeDirents = [
      { name: 'file1.txt', isDirectory: () => false },
      { name: 'file2.txt', isDirectory: () => false },
    ];
    readdirStub.withArgs('/fake/dir').resolves(fakeDirents);
    statStub.withArgs('/fake/dir/file1.txt').resolves({ size: 10 });
    statStub.withArgs('/fake/dir/file2.txt').resolves({ size: 20 });

    const files = await findFiles('/fake/dir');

    assert.deepStrictEqual(files, [
      { path: '/fake/dir/file1.txt', size: 10 },
      { path: '/fake/dir/file2.txt', size: 20 },
    ]);
  });

  it('should recursively find files in subdirectories', async () => {
    const rootDirents = [
      { name: 'file1.txt', isDirectory: () => false },
      { name: 'subdir', isDirectory: () => true },
    ];
    const subDirents = [{ name: 'file2.txt', isDirectory: () => false }];

    readdirStub.withArgs('/fake/dir').resolves(rootDirents);
    readdirStub.withArgs('/fake/dir/subdir').resolves(subDirents);

    statStub.withArgs('/fake/dir/file1.txt').resolves({ size: 10 });
    statStub.withArgs('/fake/dir/subdir/file2.txt').resolves({ size: 20 });

    const files = await findFiles('/fake/dir');

    assert.deepStrictEqual(files, [
      { path: '/fake/dir/file1.txt', size: 10 },
      { path: '/fake/dir/subdir/file2.txt', size: 20 },
    ]);
  });

  it('should handle errors when stating a file', async () => {
    const fakeDirents = [
      { name: 'file1.txt', isDirectory: () => false },
      { name: 'file2.txt', isDirectory: () => false },
    ];
    readdirStub.withArgs('/fake/dir').resolves(fakeDirents);
    statStub.withArgs('/fake/dir/file1.txt').resolves({ size: 10 });
    statStub.withArgs('/fake/dir/file2.txt').rejects(new Error('Permission denied'));

    const files = await findFiles('/fake/dir');

    assert.deepStrictEqual(files, [
      { path: '/fake/dir/file1.txt', size: 10 },
    ]);
  });

  it('should handle errors when reading a directory', async () => {
    readdirStub.withArgs('/fake/dir').rejects(new Error('Permission denied'));
    const files = await findFiles('/fake/dir');
    assert.deepStrictEqual(files, []);
  });
});
