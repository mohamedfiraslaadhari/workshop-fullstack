import React, { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { ProductForm } from './ProductForm';
import { ProductCard } from './ProductCard';

export const ProductList = () => {
  const { products, loading, error, addProduct, deleteProduct } =
    useProducts();
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <div>
      <ProductForm onSubmit={addProduct} />

      <p>Panier : {cart.length} article(s)</p>

      {loading && <p>Chargement...</p>}
      {error && <p style={{ color: 'red' }}>Erreur : {error}</p>}

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={handleAddToCart}
          onDelete={deleteProduct}
        />
      ))}
    </div>
  );
};