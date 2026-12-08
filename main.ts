import { chmodSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = join(dirname(realpathSync(fileURLToPath(import.meta.url))), 'call.txt');
const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
let entry = decoder.decode(readFileSync(source)).replace(/\r\n?/g, '\n');
if (entry.endsWith('\n')) {
    entry = entry.slice(0, -1);
}

const characters = Array.from(entry).length;
// Match Python's Unicode whitespace rules, including U+001C through U+001F.
if (characters < 1 || characters > 400 || /^[\p{White_Space}\u001c-\u001f]*$/u.test(entry)) {
    throw new Error('The BTC call must contain 1 to 400 nonblank UTF-8 characters.');
}

mkdirSync('/output', { recursive: true });
const artifact = '/output/entry.txt';
writeFileSync(artifact, entry, { encoding: 'utf8', mode: 0o644 });
chmodSync(artifact, 0o644);
