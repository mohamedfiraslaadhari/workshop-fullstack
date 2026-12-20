import { ProductList } from './components/ProductList';

function App() {
  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 16 }}>
      <h1>Gestion de produits</h1>
      <ProductList />
    </div>
  );
}

export default App;