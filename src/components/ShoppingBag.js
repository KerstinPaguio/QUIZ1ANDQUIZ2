import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import formatPrice from '../utils/formatPrice';

function ShoppingBag({ onClose }) {
  const {
    items,
    itemCount,
    subtotal,
    shippingFee,
    total,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <div className="bag-overlay">
      <button
        aria-label="Close shopping bag"
        className="bag-backdrop"
        onClick={onClose}
        type="button"
      />
      <div
        aria-label="Shopping bag"
        aria-modal="true"
        className="bag-drawer"
        role="dialog"
      >
        <div className="bag-heading">
          <div>
            <p className="eyebrow mb-1">YOUR SELECTION</p>
            <h2>Your bag <span>({itemCount})</span></h2>
          </div>
          <button
            aria-label="Close shopping bag"
            className="bag-close"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>
        {items.length === 0 ? (
          <div className="empty-bag">
            <p>Your bag is taking a little breather.</p>
            <Link
              className="text-link"
              onClick={onClose}
              to="/?screen=collection"
            >
              Continue exploring
            </Link>
          </div>
        ) : (
          <>
            <div className="bag-items">
              {items.map((item) => (
                <article className="bag-item" key={item.id}>
                  <img alt={`${item.name} in ${item.color}`} src={item.image} />
                  <div className="bag-item-info">
                    <h3>{item.name}</h3>
                    <p>Color: {item.color}</p>
                    <p>Size: {item.size}</p>
                    <p className="bag-item-price">
                      {formatPrice(item.price * item.quantity, item.currency)}
                    </p>
                    <div className="bag-item-actions">
                      <div
                        aria-label={`Quantity for ${item.name}`}
                        className="quantity-control"
                      >
                        <button
                          aria-label={`Decrease quantity for ${item.name}`}
                          disabled={item.quantity <= 1}
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          type="button"
                        >
                          −
                        </button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button
                          aria-label={`Increase quantity for ${item.name}`}
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          type="button"
                        >
                          +
                        </button>
                      </div>
                      <button
                        aria-label={`Remove ${item.name}`}
                        className="remove-item"
                        onClick={() => removeItem(item.id)}
                        type="button"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="bag-summary">
              <div className="bag-summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="bag-summary-row">
                <span>Shipping</span>
                <span>
                  {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="bag-summary-row bag-total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p>
                {subtotal >= 3000
                  ? 'Complimentary local delivery applied.'
                  : 'Complimentary local delivery on orders over ₱3,000.'}
              </p>
              <Link
                className="btn btn-dark checkout-button"
                onClick={onClose}
                to="/checkout"
              >
                Continue to checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ShoppingBag;
