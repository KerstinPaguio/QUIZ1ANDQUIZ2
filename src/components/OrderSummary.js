import formatPrice from '../utils/formatPrice';

function OrderSummary({ items, subtotal, shippingFee, total }) {
  return (
    <aside aria-label="Order summary" className="order-summary">
      <h2>Order summary</h2>
      <div className="order-summary-items">
        {items.map((item) => (
          <article className="order-summary-item" key={item.id}>
            <img alt={`${item.name} in ${item.color}`} src={item.image} />
            <div className="order-summary-item-info">
              <h3>{item.name}</h3>
              <p>{item.color} <span>·</span> {item.size}</p>
              <p>Quantity: {item.quantity}</p>
            </div>
            <span className="order-summary-item-price">
              {formatPrice(item.price * item.quantity, item.currency)}
            </span>
          </article>
        ))}
      </div>
      <div className="order-totals">
        <div className="order-total-row">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="order-total-row">
          <span>Shipping</span>
          <span>
            {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
          </span>
        </div>
        <div className="order-total-row order-grand-total">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
        <p className="shipping-note">
          {shippingFee === 0
            ? 'Complimentary local delivery applied.'
            : 'Complimentary local delivery on orders over ₱3,000.'}
        </p>
      </div>
    </aside>
  );
}

export default OrderSummary;
