import { cp, mkdir, mkdtemp, rename, rm, lstat, realpath, readdir } from 'node:fs/promises';
import { dirname, join, resolve, relative, isAbsolute, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// The reconciled static site is the sole authoritative publish source.
const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, 'src', 'site');
const output = resolve(root, process.env.SITE_OUTPUT || 'dist');
const contains = (parent, child) => {
  const r = relative(parent, child);
  return r === '' || (!isAbsolute(r) && r !== '..' && !r.startsWith('..' + sep));
};
const exists = async p => { try { return await lstat(p); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } };
if (contains(output, root) || contains(join(root, 'src'), output) || contains(output, source)) {
  throw new Error('Unsafe output path: ' + output);
}
await mkdir(dirname(output), { recursive: true });
const physical = join(await realpath(dirname(output)), output.split(sep).at(-1));
const physicalRoot = await realpath(root);
if (contains(physical, physicalRoot) || contains(join(physicalRoot, 'src'), physical)) throw new Error('Unsafe resolved output path');
const previous = await exists(output);
if (previous && (!previous.isDirectory() || previous.isSymbolicLink())) throw new Error('Output must be a real directory');
// Never overwrite an arbitrary nonempty custom directory. Existing site output
// must contain the expected entry points; the default dist is subject to the same check.
if (previous && (await readdir(output)).length && !(await exists(join(output, 'index.html')) && await exists(join(output, 'epaf-reference', 'index.html')))) {
  throw new Error('Refusing to replace a nonempty directory that is not recognizable website output');
}
const stage = await mkdtemp(join(dirname(output), '.website-build-'));
const next = join(stage, 'next');
const backup = join(stage, 'previous');
let moved = false;
try {
  await cp(source, next, { recursive: true, errorOnExist: true, force: false });
  for (const path of ['index.html', 'epaf-reference/index.html', 'epaf-reference/assets/reference.css']) {
    if (!(await exists(join(next, path)))?.isFile()) throw new Error('Missing source: ' + path);
  }
  if (previous) { await rename(output, backup); moved = true; }
  try { await rename(next, output); }
  catch (error) { if (moved) { await rename(backup, output); moved = false; } throw error; }
  console.log('Built static website: ' + output);
} finally {
  // Preserve the backup if publishing or rollback failed unexpectedly.
  if (moved && !(await exists(output))) console.error('Previous output preserved at ' + backup);
  else await rm(stage, { recursive: true, force: true });
}
