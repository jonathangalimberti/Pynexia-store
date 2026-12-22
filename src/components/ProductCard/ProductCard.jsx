import { Link } from "react-router-dom";
import "./ProductCard.css";
import { useCart } from "../../context/CartContext";

const productCardImageSizes =
  "(max-width: 575.98px) calc(100vw - 24px), (max-width: 767.98px) 248px, (max-width: 991.98px) 338px, (max-width: 1199.98px) 216px, (max-width: 1399.98px) 261px, 306px";

function ProductCard({ product, fetchPriority }) {

const {addItem} = useCart()

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-link">
        <div className="product-card-image">
          <img
            src={product.image}
            srcSet={product.imageSrcSet}
            sizes={productCardImageSizes}
            alt={product.name}
            fetchPriority={fetchPriority}
          />
        </div>

        <div className="product-card-content">
          <p className="product-card-category">{product.category}</p>

          <h3 className="product-card-title">{product.name}</h3>

          <p className="product-card-price">${product.price}</p>
        </div>
      </Link>
      <button
        type="button"
        className="product-card-button"
        onClick={() => addItem(product)}
      >
        Add to cart
      </button>
    </article>
  );
}

export default ProductCard;
