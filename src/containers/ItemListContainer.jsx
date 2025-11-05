import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import ItemList from "../components/ItemList";

const ItemListContainer = () => {
  const [filteredProducts, setFilteredProducts] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    const getProducts = new Promise((resolve) => {
      setTimeout(() => resolve(products), 1000);
    });

    getProducts.then((res) => {
      if (categoryId) {
        setFilteredProducts(res.filter((prod) => prod.category === categoryId));
      } else {
        setFilteredProducts(res);
      }
    });
  }, [categoryId]);

  return <ItemList products={filteredProducts} />;
};

export default ItemListContainer;
