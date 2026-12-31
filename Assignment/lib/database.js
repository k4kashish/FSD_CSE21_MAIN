const { MongoClient } = require('mongodb');

async function connect() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  return { client, db: client.db('studentDB') };
}

async function run(task) {
  const { client, db } = await connect();
  try {
    await task(db);
  } finally {
    await client.close();
  }
}

module.exports = { connect, run };
