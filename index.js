#!/usr/bin/env node

import inquirer from 'inquirer';
import { getCleanableFiles } from './src/cleaner.js';
import { deleteFiles } from './src/deleter.js';

function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

async function main() {
  console.log('Scanning for junk files...');
  const allFiles = await getCleanableFiles();

  if (allFiles.length === 0) {
    console.log('No junk files found.');
    return;
  }

  const filesByType = allFiles.reduce((acc, file) => {
    if (!acc[file.type]) {
      acc[file.type] = {
        files: [],
        totalSize: 0,
      };
    }
    acc[file.type].files.push(file);
    acc[file.type].totalSize += file.size;
    return acc;
  }, {});

  const choices = Object.entries(filesByType).map(([type, data]) => ({
    name: `${type} (${data.files.length} files, ${formatBytes(data.totalSize)})`,
    value: type,
    checked: true,
  }));

  const { selectedTypes } = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'selectedTypes',
      message: 'Select the file types you want to clean:',
      choices,
    },
  ]);

  if (selectedTypes.length === 0) {
    console.log('No file types selected. Exiting.');
    return;
  }

  const filesToDelete = allFiles.filter((file) =>
    selectedTypes.includes(file.type)
  );

  const totalSizeToDelete = filesToDelete.reduce(
    (acc, file) => acc + file.size,
    0
  );

  const { confirmDelete } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirmDelete',
      message: `You are about to delete ${
        filesToDelete.length
      } files, totaling ${formatBytes(
        totalSizeToDelete
      )}. Are you sure you want to continue?`,
      default: false,
    },
  ]);

  if (confirmDelete) {
    await deleteFiles(filesToDelete);
    console.log('Deletion complete!');
  } else {
    console.log('Operation cancelled.');
  }
}

main();
