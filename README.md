# Exercise Tracker

A full-stack MERN (MongoDB, Express, React, Node.js) app for logging workouts. You can create, view, edit and delete exercises through a React single-page app backed by a REST API.

Built for CS 290 (Web Development) at Oregon State University, Fall 2025, Assignment 9.

## Features

- View every logged exercise in a table
- Add a new exercise with a name, reps, weight, unit and date
- Edit an existing exercise
- Delete an exercise
- Server-side validation that returns `400 Invalid request` for bad input

## Tech stack

| Layer    | Tools                                              |
| -------- | -------------------------------------------------- |
| Frontend | React 18, React Router 6, React Icons, Vite 4      |
| Backend  | Node.js, Express 4, express-async-handler, dotenv  |
| Database | MongoDB with Mongoose 7                            |

## Project structure

```
.
├── backend-rest/                 # Express REST API
│   ├── index.mjs                 # Server entry point and routes
│   ├── exercise-controller.mjs   # Request handlers and validation
│   ├── exercise-models.mjs       # Mongoose schema and database functions
│   ├── a9-test-requests.http     # Sample requests for the REST Client extension
│   └── package.json
├── frontend-react/
│   └── src/
│       ├── App.jsx               # Routes and page layout
│       ├── main.jsx              # React entry point
│       ├── index.css
│       ├── components/           # Navigation, ExerciseList, Exercise
│       └── pages/                # HomePage, CreatePage, EditPage
├── index.html                    # Vite HTML entry
├── vite.config.js                # Vite config; proxies /exercises to the backend
└── package.json                  # Frontend dependencies and scripts
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- A MongoDB database, either local or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Set up the backend

```bash
cd backend-rest
npm install
```

Create a `.env` file in `backend-rest/`:

```
PORT=3000
MONGODB_CONNECT_STRING=<your MongoDB connection string>
```

Keep `PORT` at `3000`, because the frontend's dev proxy in `vite.config.js` forwards requests to `http://localhost:3000`.

Start the server:

```bash
npm start
```

You should see `Server running on port 3000...` followed by `Successfully connected to MongoDB using Mongoose!`.

### 2. Run the frontend

In a second terminal, from the repository root:

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually http://localhost:5173.

## REST API

Base URL: `http://localhost:3000`

| Method | Endpoint          | Description           | Success | Errors   |
| ------ | ----------------- | --------------------- | ------- | -------- |
| POST   | `/exercises`      | Create an exercise    | 201     | 400      |
| GET    | `/exercises`      | List all exercises    | 200     |          |
| GET    | `/exercises/:_id` | Get one exercise      | 200     | 404      |
| PUT    | `/exercises/:_id` | Replace an exercise   | 200     | 400, 404 |
| DELETE | `/exercises/:_id` | Delete an exercise    | 204     | 404      |

Error responses have the body `{"Error": "Invalid request"}` (400) or `{"Error": "Not found"}` (404).

### Exercise object

```json
{
  "name": "Deadlift",
  "reps": 12,
  "weight": 30,
  "unit": "kgs",
  "date": "2025-08-27"
}
```

### Validation rules

POST and PUT requests must satisfy all of these, or the API returns 400:

| Field    | Rule                                        |
| -------- | ------------------------------------------- |
| `name`   | Non-empty string                            |
| `reps`   | Integer greater than 0                      |
| `weight` | Integer greater than or equal to 0          |
| `unit`   | One of `kgs`, `lbs` or `miles`              |
| `date`   | A date string that `Date.parse` can read    |

### Testing the API

`backend-rest/a9-test-requests.http` contains 16 requests that exercise every endpoint, including the error cases. To run them:

1. Install the [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) extension for VS Code.
2. Start the backend.
3. Send request 1, copy the `_id` from its response into `@DEADLIFT_ID` at the top of the file, then send the rest in order.

## Author

Jesus Arias
