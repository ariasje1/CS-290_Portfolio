import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const EditPage = ({ exerciseToEdit }) => {
    // Initialize state with the exerciseToEdit passed from App
    const [name, setName] = useState(exerciseToEdit.name);
    const [reps, setReps] = useState(exerciseToEdit.reps);
    const [weight, setWeight] = useState(exerciseToEdit.weight);
    const [unit, setUnit] = useState(exerciseToEdit.unit);
    
    // Format date for input type="date" (YYYY-MM-DD)
    const formattedDate = exerciseToEdit.date ? exerciseToEdit.date.substring(0, 10) : '';
    const [date, setDate] = useState(formattedDate);

    const navigate = useNavigate();

    const editExercise = async () => {
        const updatedExercise = { name, reps, weight, unit, date };
        const response = await fetch(`/exercises/${exerciseToEdit._id}`, {
            method: 'PUT',
            body: JSON.stringify(updatedExercise),
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (response.status === 200) {
            alert("Successfully edited the exercise!");
            navigate("/");
        } else {
            alert(`Failed to edit exercise, status code = ${response.status}`);
            navigate("/");
        }
    };

    return (
        <div>
            <h2>Edit Exercise</h2>
            <form onSubmit={(e) => { e.preventDefault(); editExercise(); }}>
                <p>
                    <label>Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)} 
                        required
                    />
                </p>
                <p>
                    <label>Reps</label>
                    <input
                        type="number"
                        value={reps}
                        onChange={e => setReps(Number(e.target.value))} 
                        required
                    />
                </p>
                <p>
                    <label>Weight</label>
                    <input
                        type="number"
                        value={weight}
                        onChange={e => setWeight(Number(e.target.value))} 
                        required
                    />
                </p>
                <p>
                    <label>Unit</label>
                    <select value={unit} onChange={e => setUnit(e.target.value)}>
                        <option value="kgs">kgs</option>
                        <option value="lbs">lbs</option>
                        <option value="miles">miles</option>
                    </select>
                </p>
                <p>
                    <label>Date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={e => setDate(e.target.value)} 
                        required
                    />
                </p>
                <button type="submit">Save</button>
            </form>
        </div>
    );
}

export default EditPage;