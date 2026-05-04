import type { Product } from "../hooks/useProducts";
import { ProductItem } from "./ProductItem";

interface Props {
  products: Product[];
}

export function ProductList({ products }: Props) {
  return (
    <>
      {products.map((p) => (
        <ProductItem key={p.id} product={p} />
      ))}
    </>
  );
}