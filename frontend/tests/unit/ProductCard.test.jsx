import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from '../../src/components/ProductCard';

describe('ProductCard', () => {
  const mockProduct = { id: 1, name: 'Chaise', price: 12999 };

  it('affiche le nom et le prix formaté', () => {
    render(
      <ProductCard product={mockProduct} onAdd={() => {}} onDelete={() => {}} />
    );

    expect(screen.getByText('Chaise')).toBeInTheDocument();
    expect(screen.getByText('129.99 €')).toBeInTheDocument();
  });

  it('appelle onAdd avec le produit au clic', () => {
    const mockOnAdd = vi.fn();
    const mockOnDelete = vi.fn();

    render(
      <ProductCard
        product={mockProduct}
        onAdd={mockOnAdd}
        onDelete={mockOnDelete}
      />
    );
    fireEvent.click(screen.getByText('Ajouter au panier'));

    expect(mockOnAdd).toHaveBeenCalledTimes(1);
    expect(mockOnAdd).toHaveBeenCalledWith(mockProduct);
  });

  it("appelle onDelete avec l'id au clic", () => {
    const mockOnAdd = vi.fn();
    const mockOnDelete = vi.fn();

    render(
      <ProductCard
        product={mockProduct}
        onAdd={mockOnAdd}
        onDelete={mockOnDelete}
      />
    );
    fireEvent.click(screen.getByText('Supprimer'));

    expect(mockOnDelete).toHaveBeenCalledWith(1);
  });
});