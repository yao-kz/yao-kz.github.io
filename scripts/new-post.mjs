// Usage: npm run new note "Post title"   or   npm run new essay "Post title"
import { mkdir, writeFile } from 'node:fs/promises';

const [kind, ...words] = process.argv.slice(2);
const title = words.join(' ').trim();
const slug = title
  .normalize('NFKD')
  .replace(/[\u0300-\u036f'’]/g, '')
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, '-')
  .replace(/^-|-$/g, '');

if (!['note', 'essay'].includes(kind) || !slug) {
  console.error('Usage: npm run new note "Post title"  (or essay)');
  process.exit(1);
}

const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const file = `src/content/posts/${slug}.md`;
const front = [
  '---',
  `title: ${JSON.stringify(title)}`,
  `date: ${date}`,
  `kind: ${kind}`,
  ...(kind === 'essay' ? ['description: ""'] : []),
  'draft: true',
  '---',
  '',
  '',
].join('\n');

try {
  await mkdir('src/content/posts', { recursive: true });
  await writeFile(file, front, { flag: 'wx' }); // wx: never overwrite an existing post
  console.log(`Created ${file}`);
} catch (err) {
  if (err.code !== 'EEXIST') throw err;
  console.error(`${file} already exists. Choose another title.`);
  process.exit(1);
}
