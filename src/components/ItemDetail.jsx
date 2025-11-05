const ItemDetail = ({ name, price, description }) => {
  return (
    <div className="item-detail">
      <h2>{name}</h2>
      <p>{description}</p>
      <p><strong>Precio:</strong> ${price}</p>
    </div>
  );
};

export default ItemDetail;
