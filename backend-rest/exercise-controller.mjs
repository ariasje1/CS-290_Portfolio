import * as exercises from './exercise-models.mjs';
import asyncHandler from 'express-async-handler';

/**
 * Validate the request body
 */
function isRequestInvalid(req) {
    const { name, reps, weight, unit, date } = req.body;

    // Check for empty name
    if (!name || name.trim().length === 0) return true;

    // Check reps is integer > 0
    if (!Number.isInteger(reps) || reps <= 0) return true;

    // Check weight is integer >= 0
    if (!Number.isInteger(weight) || weight < 0) return true;

    // Check unit is valid string
    if (!unit || (unit !== 'kgs' && unit !== 'lbs' && unit !== 'miles')) return true;

    // Check date
    if (!date || isNaN(Date.parse(date))) return true;

    return false;
}

/**
 * Create a new exercise.
 */
const create = asyncHandler(async (req, res) => {
    if (isRequestInvalid(req)) {
        return res.status(400).json({ Error: 'Invalid request' });
    }

    const { name, reps, weight, unit, date } = req.body;
    const exercise = await exercises.createExercise(name, reps, weight, unit, date);
    res.status(201).json(exercise);
});

/**
 * Retrieve all exercises.
 */
const retrieveAll = asyncHandler(async (req, res) => {
    const result = await exercises.findExercises();
    res.status(200).json(result);
});

/**
 * Retrieve exercise by ID.
 */
const retrieveOne = asyncHandler(async (req, res) => {
    const result = await exercises.findExerciseById(req.params._id);
    if (result !== null) {
        res.json(result);
    } else {
        res.status(404).json({ Error: 'Not found' });
    }
});

/**
 * Update exercise.
 */
const update = asyncHandler(async (req, res) => {
    // VALIDATION FIRST (as per requirements)
    if (isRequestInvalid(req)) {
        return res.status(400).json({ Error: 'Invalid request' });
    }

    // Check existence and update
    const { name, reps, weight, unit, date } = req.body;
    const numUpdated = await exercises.replaceExercise(req.params._id, name, reps, weight, unit, date);

    if (numUpdated === 1) {
        // Fetch and return the updated document to match requirements
        const updatedExercise = await exercises.findExerciseById(req.params._id);
        res.json(updatedExercise);
    } else {
        res.status(404).json({ Error: 'Not found' });
    }
});

/**
 * Delete exercise.
 */
const remove = asyncHandler(async (req, res) => {
    const deletedCount = await exercises.deleteExerciseById(req.params._id);
    
    if (deletedCount === 1) {
        res.status(204).send();
    } else {
        res.status(404).json({ Error: 'Not found' });
    }
});

export { create, retrieveAll, retrieveOne, update, remove };