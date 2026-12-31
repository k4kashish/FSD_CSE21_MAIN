const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

const students = [
    { id: 1, name: 'Amit', age: 20 },
    { id: 2, name: 'Riya', age: 21 },
    { id: 3, name: 'Rahul', age: 22 }
];

const schema = buildSchema(`
    type Student {
        id: Int
        name: String
        age: Int
    }

    type Query {
        hello: String
        getStudents: [Student]
        getStudent(id: Int!): Student
    }
`);

const root = {
    hello: () => 'Welcome to GraphQL API',
    getStudents: () => students,
    getStudent: ({ id }) => students.find((student) => student.id === id) || null
};

app.use('/graphql', graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true
}));

const port = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(port, () => {
        console.log(`GraphQL server running at http://localhost:${port}/graphql`);
    });
}

module.exports = app;
