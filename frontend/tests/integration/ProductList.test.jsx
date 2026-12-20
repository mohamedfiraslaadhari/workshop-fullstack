import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductList } from '../../src/components/ProductList';

// vi.hoisted : crée les espions avant que vi.mock ne s'exécute
const mocks = vi.hoisted(() => ({
  addProduct: vi.fn(),
  deleteProduct: vi.fn(),
}));

// Mock du hook useProducts : aucun vrai appel réseau
vi.mock('../../src/hooks/useProducts', () => ({
  useProducts: () => ({
    products: [
      { id: 1, name: 'Chaise', price: 12999, category: 'Mobilier' },
      { id: 2, name: 'Table', price: 24999, category: 'Mobilier' },
    ],
    loading: false,
    error: null,
    addProduct: mocks.addProduct,
    deleteProduct: mocks.deleteProduct,
    refresh: vi.fn(),
  }),
}));

describe('ProductList (intégration)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche la liste des produits', () => {
    render(<ProductList />);
    expect(screen.getByText('Chaise')).toBeInTheDocument();
    expect(screen.getByText('Table')).toBeInTheDocument();
  });

  it('ajoute un produit via le formulaire', async () => {
    const user = userEvent.setup();
    render(<ProductList />);

    await user.type(screen.getByLabelText('Nom'), 'Bureau');
    await user.type(screen.getByLabelText('Prix (centimes)'), '19999');
    await user.click(screen.getByRole('button', { name: /^Ajouter$/ }));

    expect(mocks.addProduct).toHaveBeenCalledWith({
      name: 'Bureau',
      price: 19999,
      category: 'Mobilier',
    });
  });

  it('supprime un produit au clic sur Supprimer', async () => {
    const user = userEvent.setup();
    render(<ProductList />);

    const boutons = screen.getAllByRole('button', { name: 'Supprimer' });
    await user.click(boutons[0]);

    expect(mocks.deleteProduct).toHaveBeenCalledWith(1);
  });
});