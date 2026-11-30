import React from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';

function Exercise({ exercise, onDelete, onEdit }) {
    return (
        <tr>
            <td>{exercise.name}</td>
            <td>{exercise.reps}</td>
            <td>{exercise.weight}</td>
            <td>{exercise.unit}</td>
            <td>{exercise.date.substring(0, 10)}</td>
            <td>
                <FaEdit onClick={() => onEdit(exercise)} title="Edit" />
            </td>
            <td>
                <FaTrash onClick={() => onDelete(exercise._id)} title="Delete" />
            </td>
        </tr>
    );
}

export default Exercise;