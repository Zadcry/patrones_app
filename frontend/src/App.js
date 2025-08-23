import React, { useState, useEffect } from 'react';
import './App.css';

// Usamos la variable de entorno para definir la URL base de la API
const API_URL = `${process.env.REACT_APP_API_URL}/estudiantes`;

function App() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [nombre, setNombre] = useState('');
  const [materia, setMateria] = useState('');
  const [nota, setNota] = useState('');
  const [error, setError] = useState(null); // Para manejar errores de conexión

  // Función para obtener los estudiantes del backend
  const fetchEstudiantes = async () => {
    try {
      const response = await fetch('/api/estudiantes');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setEstudiantes(data);
      setError(null); // Limpiar errores si la conexión es exitosa
    } catch (e) {
      console.error("Error al obtener estudiantes:", e);
      setError("No se pudo conectar al backend. ¿Está encendido?");
    }
  };

  // useEffect se ejecuta cuando el componente se monta
  useEffect(() => {
    fetchEstudiantes();
  }, []);

  // Función para manejar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    const nuevoEstudiante = { nombre, materia, nota: parseFloat(nota) };
    
    try {
      const response = await fetch('/api/estudiantes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(nuevoEstudiante),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Limpiamos el formulario y recargamos la lista
      setNombre('');
      setMateria('');
      setNota('');
      fetchEstudiantes();
    } catch (e) {
      console.error("Error al guardar el estudiante:", e);
      setError("No se pudo guardar el estudiante. Revisa la conexión.");
    }
  };

  return (
    <div className="App">
      <h1>Lista de Estudiantes</h1>
      
      {/* Mostramos un mensaje de error si no se puede conectar */}
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre" required />
        <input type="text" value={materia} onChange={(e) => setMateria(e.target.value)} placeholder="Materia" required />
        <input type="number" step="0.1" value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Nota" required />
        <button type="submit">Añadir Estudiante</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Materia</th>
            <th>Nota</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((est) => (
            <tr key={est.id}>
              <td>{est.nombre}</td>
              <td>{est.materia}</td>
              <td>{est.nota}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;