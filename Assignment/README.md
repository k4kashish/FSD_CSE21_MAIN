# FSD Workshop I · 25VA351

Ishaan Maheshwari · CSE 21

Use Node.js 20 or newer. From this Assignment directory, run `npm ci` once.
Run each command below from the same directory. Servers listen on 127.0.0.1.
Stop a server with Ctrl+C.

| Exercise | Command | Result |
| --- | --- | --- |
| 01 | node ASSIGNMENT-01 | EventEmitter, simulated click and event loop trace |
| 02 | node ASSIGNMENT-02 | Create, read, update and delete a temporary file |
| 03 | node ASSIGNMENT-03 | Open http://127.0.0.1:3003/ for Hello World |
| 04 | node ASSIGNMENT-04 | POST a GraphQL query to port 3004 at /graphql |
| 05 | node ASSIGNMENT-05 | In-memory books API on port 3005 |
| 06 | node ASSIGNMENT-06 | Open http://127.0.0.1:3006/ and navigate to About and Contact |
| 07 | node ASSIGNMENT-07 | Create studentDB.students if missing |
| 08 | node ASSIGNMENT-08 | Seed five examples, query ages over 20, update one and delete one |
| 09 | npm start | Student REST API on port 3009 |
| 10 | [Submission guide](ASSIGNMENT-10/README.md) | Prepare the Express and MongoDB project for GitHub |

## Examples

Send JSON with Content-Type application/json using Postman or another HTTP client.

- POST /graphql with `{"query":"{ hello students { id name } }"}`.
- POST /books with `{"title":"Node Basics"}`. GET /books lists books.
  PUT /books/1 with a new title, then DELETE /books/1. Restarting clears the list.
- For the student endpoints see the [API guide](ASSIGNMENT-10/README.md).

## Database and tests

For 07–09 start MongoDB locally on port 27017 or set the MONGODB_URI environment
variable to a development MongoDB connection string. The database name is studentDB.
Use a practice database. Exercise 08 reserves IDs fsd-workshop-08-0 through -4.
It inserts missing examples and leaves four sample records after completion.

Run `npm test` for HTTP, GraphQL, books and page tests. To include the student
API integration test, set TEST_MONGODB_URI to a test server with write access
to fsd_tests. The test creates and removes its own unique collection.
