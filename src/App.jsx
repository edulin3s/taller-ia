

import React, { useState, useEffect } from 'react';
import BreadCalculator from './components/BreadCalculator';



function App() {
  const [message, setMessage] = useState('');
  const [formulas, setFormulas] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editFormula, setEditFormula] = useState(null);

  const fetchFormulas = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/formulas');
      if (res.ok) {
        setFormulas(await res.json());
      }
    } catch (err) {
      // ignore
    }
  };

  useEffect(() => {
    fetchFormulas();
  }, []);

  const handleSave = async (formula) => {
    setMessage('Guardando...');
    try {
      const res = await fetch('http://localhost:4000/api/formulas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formula),
      });
      if (res.ok) {
        setMessage('Fórmula guardada correctamente.');
        fetchFormulas();
      } else {
        setMessage('Error al guardar la fórmula.');
      }
    } catch (err) {
      setMessage('Error de conexión con el backend.');
    }
  };

  const handleDelete = async (index) => {
    if (!window.confirm('¿Eliminar esta fórmula?')) return;
    setMessage('Eliminando...');
    try {
      const res = await fetch(`http://localhost:4000/api/formulas/${index}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setMessage('Fórmula eliminada.');
        fetchFormulas();
      } else {
        setMessage('Error al eliminar.');
      }
    } catch (err) {
      setMessage('Error de conexión con el backend.');
    }
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditFormula(formulas[index]);
  };

  const handleEditChange = (e) => {
    setEditFormula({
      ...editFormula,
      [e.target.name]: e.target.type === 'number' ? Number(e.target.value) : e.target.value,
    });
  };

  const handleEditSave = async () => {
    setMessage('Actualizando...');
    try {
      const res = await fetch(`http://localhost:4000/api/formulas/${editIndex}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editFormula),
      });
      if (res.ok) {
        setMessage('Fórmula actualizada.');
        setEditIndex(null);
        setEditFormula(null);
        fetchFormulas();
      } else {
        setMessage('Error al actualizar.');
      }
    } catch (err) {
      setMessage('Error de conexión con el backend.');
    }
  };

  const handleEditCancel = () => {
    setEditIndex(null);
    setEditFormula(null);
  };

  return (
    <div>
      <BreadCalculator onSave={handleSave} />
      {message && <div style={{textAlign:'center',marginTop:16}}>{message}</div>}
      <div style={{maxWidth: 500, margin: '2rem auto'}}>
        <h3>Fórmulas guardadas</h3>
        <ul style={{padding:0, listStyle:'none'}}>
          {formulas.map((f, i) => (
            <li key={i} style={{borderBottom:'1px solid #eee', padding:'8px 0'}}>
              {editIndex === i ? (
                <div>
                  <input name="name" value={editFormula.name} onChange={handleEditChange} style={{width:'40%'}} placeholder="Nombre" />
                  <input name="flour" type="number" value={editFormula.flour} onChange={handleEditChange} style={{width:'15%'}} />g
                  <input name="water" type="number" value={editFormula.water} onChange={handleEditChange} style={{width:'10%'}} />%
                  <input name="salt" type="number" value={editFormula.salt} onChange={handleEditChange} style={{width:'10%'}} />%
                  <input name="starter" type="number" value={editFormula.starter} onChange={handleEditChange} style={{width:'10%'}} />%
                  <button onClick={handleEditSave}>Guardar</button>
                  <button onClick={handleEditCancel}>Cancelar</button>
                </div>
              ) : (
                <>
                  <strong>{f.name || 'Sin nombre'}</strong> — Harina: {f.flour}g, Agua: {f.water}%, Sal: {f.salt}%, Masa madre: {f.starter}%
                  <button onClick={() => handleEdit(i)} style={{marginLeft:8}}>Editar</button>
                  <button onClick={() => handleDelete(i)} style={{marginLeft:8}}>Borrar</button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
