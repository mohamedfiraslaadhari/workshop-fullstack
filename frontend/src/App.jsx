import { ProductList } from './components/ProductList';
import { Quiz } from './components/Quiz';

function App() {
  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 16 }}>
      <h1>Gestion de produits</h1>
      <ProductList />
      <hr style={{ margin: '32px 0' }} />
      <Quiz />
    </div>
  );
}

export default App;