import { useProducts } from "../hooks/useProducts";
import { Loading } from "../components/Loading";
import { ProductList } from "../components/ProductList";

export default function ProductPage() {
  const { products, loading } = useProducts();

  if (loading) return <Loading />;

  return (
    <div>
      <h1>Produtos</h1>
      <ProductList products={products} />
    </div>
  );
}