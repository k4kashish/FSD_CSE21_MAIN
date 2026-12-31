const { run } = require('../lib/database');

run(async db => {
  const students = db.collection('students');
  // Stable IDs keep repeat runs from accumulating duplicate examples.
  const names = ['Asha', 'Dev', 'Kabir', 'Riya', 'Meera'];
  const examples = names.map((name, i) => ({
    _id: 'fsd-workshop-08-' + i, name, age: 19 + i, sample: true
  }));
  for (const record of examples) {
    await students.updateOne(
      { _id: record._id, sample: true },
      { $setOnInsert: record }, { upsert: true }
    );
  }
  console.table(await students.find({ age: { $gt: 20 } }).toArray());
  const first = { _id: examples[0]._id, sample: true };
  await students.updateOne(first, { $set: { age: 21 } });
  console.log('Updated:', await students.findOne(first));
  const result = await students.deleteOne({ _id: examples[4]._id, sample: true });
  console.log('Deleted:', result.deletedCount);
}).catch(error => { console.error(error.message); process.exitCode = 1; });
