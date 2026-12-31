# 10 · Publish the student REST API

[GitHub repository](https://github.com/ishaanmaheshwaricodedeveloper/FSD_CSE21)

The project for submission is [Assignment 09](../ASSIGNMENT-09). Its entry point
starts Express after MongoDB connects. The route handlers live in app.js and
the shared connection helper lives in [lib](../lib/database.js). Keep the entire
Assignment directory together for the dependency lockfile and shared modules.

## Run locally

From the repository root with Node.js 20+ and MongoDB running locally, run

```sh
cd Assignment
npm ci
node ASSIGNMENT-07
npm start
```

Open http://127.0.0.1:3009/students to list students. Use JSON for writes.
Replace :id with the _id returned by POST.

| Method | Path | Body | Success |
| --- | --- | --- | --- |
| POST | /students | {"name":"Asha","age":20} | 201 and created record |
| GET | /students | None | 200 and array |
| PUT | /students/:id | {"name":"Asha","age":21} | 200 and updated record |
| DELETE | /students/:id | None | 204 with empty body |

Invalid IDs and invalid fields return 400. Missing records return 404.
The API is intended for local practice and has no authentication.

## GitHub submission

The ZIP contains source files only. In a working clone, move the previous
Assignment directory to Archive/Assignment before copying the new Assignment
folder and root README. If you already moved it, skip that step.
Check the staged changes from the repository root. Confirm that CLASS WORK
is unchanged and that no credentials or node_modules are included.

```sh
git add -- Assignment Archive README.md
git diff --cached --stat
git commit -m "Organize FSD workshop exercises and document the MongoDB student API"
git push origin HEAD
```

Verify the branch on GitHub and submit its link. Publishing requires write access.
