const { run } = require('../lib/database');

run(async db => {
  const exists = await db.listCollections({ name: 'students' }).hasNext();
  if (!exists) await db.createCollection('students');
  console.log('Ready: studentDB.students');
}).catch(error => { console.error(error.message); process.exitCode = 1; });
