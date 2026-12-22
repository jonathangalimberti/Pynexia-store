import ProductCard from "../ProductCard/ProductCard.jsx";
import "./ProductList.css";

function ProductList({ products = [], highPriorityProductId }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          fetchPriority={
            product.id === highPriorityProductId ? "high" : undefined
          }
        />
      ))}
    </div>
  );
}

export default ProductList;
