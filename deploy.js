
import fs from 'node:fs/promises';
import path from 'node:path';

// Source and destination folders
const source = 'dist';
const destination = '../save-that-cat';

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
      const content = await fs.readFile(filePath, 'utf8');

      await fs.writeFile(
        filePath,
        content.replaceAll('/assets', 'assets')
      );
    }
  }
}

// 3. Process destination folder
await updateFiles(destination);

console.log('All done!');
