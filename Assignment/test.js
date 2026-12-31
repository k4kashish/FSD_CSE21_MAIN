const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');

async function serve(t, app) {
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  return (path, method = 'GET', body) => fetch(
    'http://127.0.0.1:' + server.address().port + path,
    { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
  );
}

test('03 HTTP response and missing page', async t => {
  const request = await serve(t, require('./ASSIGNMENT-03'));
  const response = await request('/');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/plain/);
  assert.equal(await response.text(), 'Hello World');
  assert.equal((await request('/missing')).status, 404);
});

test('04 GraphQL query', async t => {
  const request = await serve(t, require('./ASSIGNMENT-04'));
  const response = await request('/graphql', 'POST', { query: '{ students { name } }' });
  assert.equal((await response.json()).data.students.length, 2);
});

test('05 book lifecycle', async t => {
  const request = await serve(t, require('./ASSIGNMENT-05'));
  const created = await request('/books', 'POST', { title: 'Node' });
  const url = '/books/' + (await created.json()).id;
  assert.equal((await request(url, 'PUT', { title: 'JS' })).status, 200);
  assert.equal((await (await request('/books')).json())[0].title, 'JS');
  assert.equal((await request(url, 'DELETE')).status, 204);
  assert.equal((await request(url, 'DELETE')).status, 404);
});

test('06 separate HTML pages', async t => {
  const request = await serve(t, require('./ASSIGNMENT-06'));
  for (const title of ['Home', 'About', 'Contact']) {
    const response = await request(title === 'Home' ? '/' : '/' + title.toLowerCase());
    assert.ok((await response.text()).includes('<h1>' + title + '</h1>'));
  }
});

test('09 student lifecycle', { skip: !process.env.TEST_MONGODB_URI }, async t => {
  const { MongoClient } = require('mongodb');
  const client = await MongoClient.connect(process.env.TEST_MONGODB_URI);
  const students = client.db('fsd_tests').collection('students_' + crypto.randomUUID());
  t.after(async () => {
    try { await students.drop(); } finally { await client.close(); }
  });
  const request = await serve(t, require('./ASSIGNMENT-09/app')(students));
  assert.equal((await request('/students', 'POST', {})).status, 400);
  const student = { name: 'Asha', age: 20 };
  const created = await request('/students', 'POST', student);
  assert.equal(created.status, 201);
  const path = '/students/' + (await created.json())._id;
  const updated = await request(path, 'PUT', { ...student, age: 22 });
  assert.equal((await updated.json()).age, 22);
  assert.equal((await (await request('/students')).json()).length, 1);
  assert.equal((await request(path, 'DELETE')).status, 204);
  assert.equal((await request(path, 'DELETE')).status, 404);
});
