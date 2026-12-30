import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const markdownFiles = [];

async function collectMarkdown(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await collectMarkdown(fullPath);
    } else if (/\\.mdx?$/i.test(entry.name)) {
      markdownFiles.push(fullPath);
    }
  }
}

function localTargets(markdown) {
  const withoutFences = markdown.replace(/^\x60\x60\x60[^\\n]*\\n[\\s\\S]*?^\x60\x60\x60\\s*$/gm, '');
  const links = /!?\\[[^\\]]*\\]\\((<[^>]+>|[^)\\s]+)(?:\\s+"[^"]*")?\\)/g;
  const targets = [];
  for (const match of withoutFences.matchAll(links)) {
    let target = match[1].replace(/^<|>$/g, '');
    if (/^(?:[a-z][a-z\\d+.-]*:|\\/\\/|#)/i.test(target)) continue;
    target = target.split(/[?#]/, 1)[0];
    if (!target) continue;
    try {
      target = decodeURIComponent(target);
    } catch {
      // Keep the original path when it contains an invalid percent escape.
    }
    targets.push(target);
  }
  return targets;
}

await collectMarkdown(root);
const missing = [];
for (const file of markdownFiles) {
  const markdown = await readFile(file, 'utf8');
  for (const target of localTargets(markdown)) {
    const resolved = target.startsWith('/')
      ? path.resolve(root, `.${target}`)
      : path.resolve(path.dirname(file), target);
    try {
      await stat(resolved);
    } catch {
      missing.push(`${path.relative(root, file)} -> ${target}`);
    }
  }
}

if (missing.length) {
  console.error('Broken local Markdown links:');
  for (const item of missing) console.error(`- ${item}`);
  process.exitCode = 1;
} else {
  console.log(`Checked local Markdown links in ${markdownFiles.length} file(s).`);
}
