import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import EditPage from './pages/EditPage';
import './index.css';

function App() {
  const [exerciseToEdit, setExerciseToEdit] = useState();

  return (
    <div className="app-container">
      <header>
        <h1>Exercise Tracker</h1>
        <p>Full Stack MERN App Demonstration</p>
      </header>
      
      <Router>
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={
              <HomePage setExerciseToEdit={setExerciseToEdit} />
            } />
            <Route path="/add-exercise" element={<CreatePage />} />
            <Route path="/edit-exercise" element={
              <EditPage exerciseToEdit={exerciseToEdit} />
            } />
          </Routes>
        </main>
      </Router>

      <footer>
        <p>&copy; 2025 Your Name</p>
      </footer>
    </div>
  );
}

export default App;