
import fs from 'node:fs/promises';
import path from 'node:path';

// Source and destination folders
const source = 'dist';
const destination = '../save-that-cat';

// Text replacements
const replacements = [
  ['/assets', 'assets'],
  ['/banner', 'banner'],
];

// 1. Copy folder
await fs.cp(source, destination, { recursive: true });

// 2. Find files and replace text
async function updateFiles(folder) {
  const files = await fs.readdir(folder, { withFileTypes: true });

  for (const file of files) {
    const filePath = path.join(folder, file.name);

    if (file.isDirectory()) {
      await updateFiles(filePath);

    } else if (file.isFile() && /\.(html|css|js|svg|json)$/i.test(file.name)) {
      let content = await fs.readFile(filePath, 'utf8');

      for (const [search, replace] of replacements) {
        content = content.replaceAll(search, replace);
      }

      await fs.writeFile(filePath, content);
    }
  }
}

// 3. Process destination folder
await updateFiles(destination);

console.log('All done!');
