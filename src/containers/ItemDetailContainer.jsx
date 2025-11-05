import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const { productId } = useParams();

  useEffect(() => {
    const getProduct = new Promise((resolve) => {
      setTimeout(() => resolve(products.find((p) => p.id === Number(productId))), 1000);
    });

    getProduct.then((res) => setProduct(res));
  }, [productId]);

  return (
    <div>
      {product ? (
        <>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>Precio: ${product.price}</p>
        </>
      ) : (
        <p>Cargando producto...</p>
      )}
    </div>
  );
};

export default ItemDetailContainer;
