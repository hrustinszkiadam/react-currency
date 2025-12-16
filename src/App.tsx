import Header from './components/Header';
import ProductList from './components/ProductList';

export default function App() {
  return (
    <div className='flex min-h-screen w-full flex-col'>
      <Header />
      <ProductList />
    </div>
  );
}
