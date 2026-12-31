const express = require('express');
const { buildSchema } = require('graphql');
const { createHandler } = require('graphql-http/lib/use/express');

const schema = buildSchema(`
  type Student { id: ID!, name: String! }
  type Query { hello: String!, students: [Student!]! }
`);
const rootValue = {
  hello: () => 'Hello World',
  students: () => [{ id: 1, name: 'Asha' }, { id: 2, name: 'Kabir' }]
};

const app = express();
app.all('/graphql', createHandler({ schema, rootValue }));
if (require.main === module) app.listen(3004, '127.0.0.1');
module.exports = app;
