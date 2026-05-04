import { useEffect, useState } from "react";

export interface Product {
  id: number;
  name: string;
  price: number;
  active: boolean;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.filter((p: Product) => p.active));
        setLoading(false);
      });
  }, []);

  return { products, loading };
}