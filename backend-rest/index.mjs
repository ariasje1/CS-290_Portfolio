import express from 'express';
import 'dotenv/config';
import * as exercises from './exercise-controller.mjs';

const PORT = process.env.PORT;

const app = express();

app.use(express.json());

/**
 * Routes
 */
app.post('/exercises', exercises.create);
app.get('/exercises', exercises.retrieveAll);
app.get('/exercises/:_id', exercises.retrieveOne);
app.put('/exercises/:_id', exercises.update);
app.delete('/exercises/:_id', exercises.remove);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}...`);
});