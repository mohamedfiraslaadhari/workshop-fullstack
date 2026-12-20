import React from 'react';
import { formatPrice } from '../utils/price';

export const ProductCard = ({ product, onAdd, onDelete }) => (
  <div
    className="product-card"
    style={{ border: '1px solid #ccc', padding: 12, margin: 8 }}
  >
    <h2>{product.name}</h2>
    <p>{formatPrice(product.price)}</p>
    <button onClick={() => onAdd(product)}>Ajouter au panier</button>
    <button onClick={() => onDelete(product.id)}>Supprimer</button>
  </div>
);