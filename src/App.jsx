import { useState, useEffect } from 'react';
import StudentCard from './components/StudentCard';
import Button from './components/Button';
import './styles/global.css';
import './styles/components.css';
import './App.css';

const initialStudents = [
  { id: 1, name: 'Karun Acharya', grade: 95, present: true },
  { id: 2, name: 'Nita Sharma', grade: 87, present: false },
  { id: 3, name: 'Krish Khadka', grade: 92, present: true },
  { id: 4, name: 'Aayush Pndey', grade: 88, present: true },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [form, setForm] = useState({ name: '', grade: '', present: true });

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('students');
      if (saved) {
        setStudents(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
  }, []);

  // Save to localStorage whenever students change
  useEffect(() => {
    try {
      localStorage.setItem('students', JSON.stringify(students));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [students]);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStudent = () => {
    if (form.name.trim() && form.grade) {
      const newStudent = {
        id: Date.now(),
        name: form.name,
        grade: parseInt(form.grade),
        present: form.present,
      };
      setStudents([...students, newStudent]);
      setForm({ name: '', grade: '', present: true });
    }
  };

  const handleToggleStatus = (id) => {
    setStudents(students.map(student =>
      student.id === id ? { ...student, present: !student.present } : student
    ));
  };

  const handleDelete = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  return (
    <div className="app">
      <h1>Student Directory</h1>
      <div className="search">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="form">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Grade"
          value={form.grade}
          onChange={(e) => setForm({ ...form, grade: e.target.value })}
        />
        <label>
          <input
            type="checkbox"
            checked={form.present}
            onChange={(e) => setForm({ ...form, present: e.target.checked })}
          />
          Present
        </label>
        <Button variant="primary" onClick={handleAddStudent}>Add Student</Button>
      </div>
      <div className="students-grid">
        {filteredStudents.length === 0 ? (
          <p className="no-results">No results found.</p>
        ) : (
          filteredStudents.map(student => (
            <StudentCard
              key={student.id}
              student={student}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;
