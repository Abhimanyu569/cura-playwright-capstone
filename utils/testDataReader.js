import fs from 'fs';

export function getTestData() {
  return JSON.parse(fs.readFileSync('./test-data/testData.json', 'utf-8'));
}