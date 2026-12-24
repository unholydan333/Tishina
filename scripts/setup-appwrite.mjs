// Один раз создаёт базу, таблицы и звуки:  node scripts/setup-appwrite.mjs
import { readFileSync } from 'node:fs';

const { APPWRITE_ENDPOINT: endpoint, APPWRITE_API_KEY: key } = process.env;
if (!endpoint || !key) throw new Error('Задайте APPWRITE_ENDPOINT и APPWRITE_API_KEY');

async function post(path, body) {
  const res = await fetch(endpoint + path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Appwrite-Project': '6b2d07b100174307ad0b',
      'X-Appwrite-Key': key,
    },
    body: JSON.stringify(body),
  });
  // 409 — уже создано, это не ошибка
  if (!res.ok && res.status !== 409) throw new Error(`${path}: ${await res.text()}`);
}

await post('/tablesdb', { databaseId: 'tishina', name: 'Tishina' });
const base = '/tablesdb/tishina/tables';

async function makeTable(id, permissions, columns) {
  await post(base, { tableId: id, name: id, permissions, rowSecurity: id !== 'sounds' });
  for (const [type, name, size] of columns) {
    await post(`${base}/${id}/columns/${type}`, { key: name, required: true, ...(size && { size }) });
  }
}

await makeTable('sounds', ['read("users")'], [['string', 'data', 10000]]);
await makeTable('favorites', ['create("users")'], [['string', 'sound_id', 50]]);
await makeTable('scenes', ['create("users")'], [
  ['string', 'name', 100], ['string', 'sound_id', 50], ['integer', 'duration_minutes'],
]);

// Колонки создаются не мгновенно
await new Promise((resolve) => setTimeout(resolve, 8000));

const source = readFileSync(new URL('../data/mockSounds.js', import.meta.url), 'utf8');
const sounds = new Function(source.replace(/export default \w+;?/, '') + '; return mockSounds;')();
for (const { id, isFavorite, ...sound } of sounds) {
  await post(`${base}/sounds/rows`, { rowId: id, data: { data: JSON.stringify(sound) } });
}
console.log(`Готово, звуков: ${sounds.length}`);
