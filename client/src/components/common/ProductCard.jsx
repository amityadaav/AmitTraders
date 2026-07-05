import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FaStar } from "react-icons/fa";
import { addToCart } from "../../redux/slices/cartSlice";
import { useCartUI } from "../../context/CartUIContext";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { openCart } = useCartUI();

  // Indian Currency Formatter
  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      })
    );

    openCart();
  };

  const goToProduct = () => {
    navigate(`/product/${product.id}`);
  };

  // Original MRP (18% higher than selling price)
  const mrp = Math.round(product.price * 1.18);

  return (
    <div
      className="product-card"
      onClick={goToProduct}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && goToProduct()}
    >
      {/* Product Image */}
      <div
        className="product-card-image-wrap"
        style={{ backgroundColor: product.bg }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        {product.badge && (
          <span className="product-card-badge">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="product-card-content">
        <div className="product-card-top">
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3 className="product-card-name">
              {product.name}

              {product.rating && (
                <span className="product-card-rating">
                  ({product.rating} <FaStar />)
                </span>
              )}
            </h3>
          </div>

          <div className="product-card-price-box">
            <span className="product-card-mrp">
              {formatPrice(mrp)}
            </span>

            <p className="product-card-price">
              {formatPrice(product.price)}
            </p>
          </div>
        </div>

        {product.description && (
          <p className="product-card-desc">
            {product.description}
          </p>
        )}

        {product.bulkPrice && (
          <p className="product-card-bulk-hint">
            From {formatPrice(product.bulkPrice)} / pair in bulk
          </p>
        )}

        <button
          className="product-card-cart-btn"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;