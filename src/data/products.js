const products = [
  { id: 1, name: "Campera", price: 30000, category: "ropa", description: "Campera deportiva de abrigo" },
  { id: 2, name: "Zapatillas", price: 50000, category: "calzado", description: "Zapatillas urbanas cómodas" },
  { id: 3, name: "Remera", price: 15000, category: "ropa", description: "Remera de algodón" },
  { id: 4, name: "Mochila", price: 25000, category: "accesorios", description: "Mochila resistente al agua" },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 1000);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.find(p => p.id === Number(id))), 1000);
  });
};

export const getProductsByCategory = (category) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.filter(p => p.category === category)), 1000);
  });
};
