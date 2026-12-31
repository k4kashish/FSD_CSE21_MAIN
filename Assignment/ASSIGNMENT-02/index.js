const fs = require('node:fs/promises');
const { join } = require('node:path');
const { tmpdir } = require('node:os');

async function run() {
  const folder = await fs.mkdtemp(join(tmpdir(), 'fsd-'));
  const file = join(folder, 'notes.txt');
  try {
    await fs.writeFile(file, 'Node.js', { flag: 'wx' });
    console.log('Created:', await fs.readFile(file, 'utf8'));
    await fs.appendFile(file, ' file operations');
    console.log('Updated:', await fs.readFile(file, 'utf8'));
    await fs.unlink(file);
    console.log('Deleted:', file);
  } finally {
    await fs.rm(folder, { recursive: true, force: true });
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
