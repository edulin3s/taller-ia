import React, { useState } from 'react';

const defaultPercentages = {
  water: 65,
  salt: 2,
  starter: 20,
};

export default function BreadCalculator({ onSave }) {
  const [flour, setFlour] = useState(1000);
  const [percentages, setPercentages] = useState(defaultPercentages);
  const [formulaName, setFormulaName] = useState('');

  const handleChange = (e) => {
    setPercentages({
      ...percentages,
      [e.target.name]: Number(e.target.value),
    });
  };

  const water = (flour * percentages.water) / 100;
  const salt = (flour * percentages.salt) / 100;
  const starter = (flour * percentages.starter) / 100;

  const handleSave = () => {
    if (onSave) {
      onSave({
        name: formulaName,
        flour,
        ...percentages,
      });
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', padding: 24, border: '1px solid #eee', borderRadius: 8 }}>
      <h2>Calculadora de Pan</h2>
      <input
        type="text"
        placeholder="Nombre de la fórmula"
        value={formulaName}
        onChange={e => setFormulaName(e.target.value)}
        style={{ width: '100%', marginBottom: 12 }}
      />
      <label>
        Harina (g):
        <input
          type="number"
          value={flour}
          min={1}
          onChange={e => setFlour(Number(e.target.value))}
          style={{ width: '100%', marginBottom: 12 }}
        />
      </label>
      <label>
        Agua (%):
        <input
          type="number"
          name="water"
          value={percentages.water}
          min={0}
          max={200}
          onChange={handleChange}
          style={{ width: '100%', marginBottom: 12 }}
        />
      </label>
      <label>
        Sal (%):
        <input
          type="number"
          name="salt"
          value={percentages.salt}
          min={0}
          max={10}
          onChange={handleChange}
          style={{ width: '100%', marginBottom: 12 }}
        />
      </label>
      <label>
        Masa madre (%):
        <input
          type="number"
          name="starter"
          value={percentages.starter}
          min={0}
          max={100}
          onChange={handleChange}
          style={{ width: '100%', marginBottom: 12 }}
        />
      </label>
      <div style={{ margin: '16px 0', fontWeight: 'bold' }}>
        <div>Agua: {water} g</div>
        <div>Sal: {salt} g</div>
        <div>Masa madre: {starter} g</div>
      </div>
      <button onClick={handleSave} style={{ width: '100%' }}>Guardar fórmula</button>
    </div>
  );
}
