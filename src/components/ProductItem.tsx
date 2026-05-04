import type { Product } from "../hooks/useProducts";

interface Props {
  product: Product;
}

export function ProductItem({ product }: Props) {
  return (
    <div>
      <h2>{product.name}</h2>
      <p>R$ {product.price.toFixed(2)}</p>
    </div>
  );
}