import sinon from 'sinon';
import assert from 'assert';
import * as utils from '../src/utils.js';
import { getLogFiles } from '../src/log-cleaner.js';
import { getTempFiles } from '../src/temp-cleaner.js';
import { getCacheFiles } from '../src/cache-cleaner.js';
import { getAptFiles } from '../src/apt-cleaner.js';
import { getTrashFiles } from '../src/trash-cleaner.js';
import os from 'os';
import path from 'path';

describe('Cleaner Modules', () => {
  let findFilesStub;

  beforeEach(() => {
    findFilesStub = sinon.stub(utils, 'findFiles');
  });

  afterEach(() => {
    sinon.restore();
  });

  it('getLogFiles should call findFiles with the correct path', async () => {
    findFilesStub.resolves([]);
    await getLogFiles();
    assert.ok(findFilesStub.calledOnceWith('/var/log'));
  });

  it('getTempFiles should call findFiles with the correct paths', async () => {
    findFilesStub.resolves([]);
    await getTempFiles();
    assert.ok(findFilesStub.calledWith('/tmp'));
    assert.ok(findFilesStub.calledWith('/var/tmp'));
  });

  it('getCacheFiles should call findFiles with the correct path', async () => {
    const homeDir = os.homedir();
    const cacheDir = path.join(homeDir, '.cache');
    findFilesStub.resolves([]);
    await getCacheFiles();
    assert.ok(findFilesStub.calledOnceWith(cacheDir));
  });

  it('getAptFiles should call findFiles with the correct path', async () => {
    findFilesStub.resolves([]);
    await getAptFiles();
    assert.ok(findFilesStub.calledOnceWith('/var/cache/apt/archives'));
  });

  it('getTrashFiles should call findFiles with the correct path', async () => {
    const homeDir = os.homedir();
    const trashDir = path.join(homeDir, '.local', 'share', 'Trash');
    findFilesStub.resolves([]);
    await getTrashFiles();
    assert.ok(findFilesStub.calledOnceWith(trashDir));
  });
});
