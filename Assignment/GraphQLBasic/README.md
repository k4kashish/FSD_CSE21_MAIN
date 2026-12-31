# Basic GraphQL API

A small Express and GraphQL API with in-memory sample student data and the GraphiQL browser interface.

## Run

```bash
npm install
npm start
```

Open [http://localhost:3000/graphql](http://localhost:3000/graphql) while the server is running.

## Try these queries in GraphiQL

Welcome message:

```graphql
{
  hello
}
```

All students:

```graphql
{
  getStudents {
    id
    name
    age
  }
}
```

Find one student by ID:

```graphql
{
  getStudent(id: 1) {
    name
    age
  }
}
```

The sample data is held in memory and resets when the server restarts. GraphiQL is the browser-based query editor, not a database or the API itself.
