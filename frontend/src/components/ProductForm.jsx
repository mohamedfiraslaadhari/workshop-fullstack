import React, { useState } from 'react';

export const ProductForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Mobilier');
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault(); // empêche le rechargement de la page
    const newErrors = {};
    if (name.trim().length < 2) newErrors.name = 'Nom trop court';
    if (!price || Number(price) <= 0) newErrors.price = 'Prix invalide';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({ name: name.trim(), price: Number(price), category });
    setName('');
    setPrice('');
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Nom</label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="price">Prix (centimes)</label>
        <input
          id="price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        {errors.price && <p style={{ color: 'red' }}>{errors.price}</p>}
      </div>
      <div>
        <label htmlFor="category">Catégorie</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Mobilier</option>
          <option>Décoration</option>
          <option>Autre</option>
        </select>
      </div>
      <button type="submit">Ajouter</button>
    </form>
  );
};