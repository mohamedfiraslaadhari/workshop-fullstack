import { test, expect } from '@playwright/test';

const API = 'http://localhost:4000/api/products';

const PRODUITS_DE_DEPART = [
  { name: 'Chaise', price: 12999, category: 'Mobilier' },
  { name: 'Table', price: 24999, category: 'Mobilier' },
  { name: 'Lampe', price: 3999, category: 'Décoration' },
];

test.describe('Parcours utilisateur complet', () => {
  test.beforeEach(async ({ page, request }) => {
    // On remet le backend dans un état connu avant chaque test
    const reponse = await request.get(API);
    const existants = await reponse.json();
    for (const produit of existants) {
      await request.delete(`${API}/${produit.id}`);
    }
    for (const produit of PRODUITS_DE_DEPART) {
      await request.post(API, { data: produit });
    }

    await page.goto('/');
  });

  test('affiche la liste initiale', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Chaise' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Table' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Lampe' })).toBeVisible();
  });

  test('ajoute un nouveau produit', async ({ page }) => {
    await page.getByLabel('Nom', { exact: true }).fill('Bureau');
    await page.getByLabel('Prix (centimes)').fill('19999');
    await page.getByRole('button', { name: 'Ajouter', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Bureau' })).toBeVisible();
    await expect(page.locator('.product-card')).toHaveCount(4);
  });

  test('supprime un produit', async ({ page }) => {
    await expect(page.locator('.product-card')).toHaveCount(3);

    const premiereCarte = page.locator('.product-card').first();
    await premiereCarte.getByRole('button', { name: 'Supprimer' }).click();

    await expect(page.locator('.product-card')).toHaveCount(2);
  });

  test('affiche une erreur si le nom est trop court', async ({ page }) => {
    await page.getByLabel('Nom', { exact: true }).fill('X');
    await page.getByLabel('Prix (centimes)').fill('100');
    await page.getByRole('button', { name: 'Ajouter', exact: true }).click();

    await expect(page.getByText('Nom trop court')).toBeVisible();
  });
});