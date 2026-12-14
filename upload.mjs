import { put } from '@vercel/blob';
import fs from 'fs';
import path from 'path';
import 'dotenv/config';

const folderPath = './public/images';
delete process.env.VERCEL_OIDC_TOKEN;
const urlMap = {};

// Sequential recursive upload preserving subfolder paths (e.g. stories/DayCare/...).
async function walkSequential(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walkSequential(full);
    } else if (entry.isFile()) {
      const rel = path.relative(folderPath, full).split(path.sep).join('/');
      const fileBuffer = fs.readFileSync(full);
      const blob = await put(`images/${rel}`, fileBuffer, { access: 'public' });
      urlMap[rel] = blob.url;
      console.log(`Uploaded: ${rel} -> ${blob.url}`);
    }
  }
}

await walkSequential(folderPath);

fs.writeFileSync('blob-urls.json', JSON.stringify(urlMap, null, 2));
console.log('Done! All URLs saved to blob-urls.json');
