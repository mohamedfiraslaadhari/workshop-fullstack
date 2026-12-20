const initialProducts = () => [
  { id: 1, name: 'Chaise', price: 12999, category: 'Mobilier' },
  { id: 2, name: 'Table', price: 24999, category: 'Mobilier' },
  { id: 3, name: 'Lampe', price: 3999, category: 'Décoration' },
];

let products = initialProducts();
let nextId = 4;

module.exports = {
  getAll: () => [...products],
  getById: (id) => products.find((p) => p.id === Number(id)),
  add: (product) => {
    const newProduct = { id: nextId++, ...product };
    products.push(newProduct);
    return newProduct;
  },
  remove: (id) => {
    const index = products.findIndex((p) => p.id === Number(id));
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
  },
  reset: () => {
    products = initialProducts();
    nextId = 4;
  },
};