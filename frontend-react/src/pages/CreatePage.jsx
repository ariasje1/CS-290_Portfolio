import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const CreatePage = () => {
    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [unit, setUnit] = useState('kgs');
    const [date, setDate] = useState('');

    const navigate = useNavigate();

    const addExercise = async () => {
        const newExercise = { name, reps, weight, unit, date };
        const response = await fetch('/exercises', {
            method: 'POST',
            body: JSON.stringify(newExercise),
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (response.status === 201) {
            alert("Successfully added the exercise!");
            navigate("/");
        } else {
            alert(`Failed to add exercise, status code = ${response.status}`);
            navigate("/");
        }
    };

    return (
        <div>
            <h2>Add Exercise</h2>
            <form onSubmit={(e) => { e.preventDefault(); addExercise(); }}>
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
                <button type="submit">Add</button>
            </form>
        </div>
    );
}

export default CreatePage;