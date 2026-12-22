import { useParams, Link } from "react-router-dom";
import products from "../../data/products.js";
import "./ProductDetail.css";
import { useCart } from "../../context/CartContext";

const productDetailImageSizes =
  "(max-width: 575.98px) calc(100vw - 74px), (max-width: 767.98px) 466px, (max-width: 991.98px) 262px, (max-width: 1199.98px) 377px, (max-width: 1399.98px) 464px, 549px";

function ProductDetail() {
  const { productId } = useParams();
  const { addItem } = useCart();

  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return (
      <section className="product-detail-not-found">
        <div className="container">
          <h1>Product not found</h1>
          <Link to="/">Back to store</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="product-detail-section">
      <div className="container">
        <Link to="/" className="product-detail-back">
          &larr; Back to store
        </Link>

        <div className="product-detail-content">
          <div className="product-detail-image">
            <img
              src={product.image}
              srcSet={product.imageSrcSet}
              sizes={productDetailImageSizes}
              alt={product.name}
            />
          </div>

          <div className="product-detail-info">
            <p className="product-detail-category">{product.category}</p>

            <h1 className="product-detail-title">{product.name}</h1>

            <p className="product-detail-price">${product.price}</p>

            <p className="product-detail-description">{product.description}</p>

            <div className="product-detail-features">
              <h2>Product features</h2>

              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className="product-detail-button"
              onClick={() => addItem(product)}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
