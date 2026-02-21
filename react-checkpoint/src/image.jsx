import product from "./product";

function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      style={{ width: "100%", height: "200px", objectFit: "cover" }}
    />
  );
}

export default Image;
