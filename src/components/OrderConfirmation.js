import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import OrderSummary from './OrderSummary';

function OrderConfirmation() {
  const { orderNumber } = useParams();
  const { state } = useLocation();
  const { lastOrder } = useCart();
  const order =
    state?.order?.orderNumber === orderNumber
      ? state.order
      : lastOrder?.orderNumber === orderNumber
        ? lastOrder
        : null;

  if (!order) {
    return <Navigate replace to="/" />;
  }

  const { customer } = order;

  return (
    <main className="confirmation-page container-fluid">
      <section aria-labelledby="confirmation-title" className="confirmation-header">
        <div aria-hidden="true" className="confirmation-mark">✓</div>
        <p className="eyebrow">Charlotte Folk · Order received</p>
        <h1 id="confirmation-title">Thank you, {customer.fullName.split(' ')[0]}.</h1>
        <p>
          Your order is confirmed. A confirmation summary is ready for{' '}
          <strong>{customer.email}</strong>.
        </p>
        <p className="confirmation-order-number">
          Order number <strong>{order.orderNumber}</strong>
        </p>
      </section>

      <div className="confirmation-layout">
        <section aria-labelledby="customer-info-title" className="customer-summary">
          <div className="checkout-form-heading">
            <h2 id="customer-info-title">Your details</h2>
          </div>
          <dl className="customer-details">
            <div>
              <dt>Full Name</dt>
              <dd>{customer.fullName}</dd>
            </div>
            <div>
              <dt>Email Address</dt>
              <dd>{customer.email}</dd>
            </div>
            <div>
              <dt>Phone Number</dt>
              <dd>{customer.phone}</dd>
            </div>
            <div>
              <dt>Shipping Address</dt>
              <dd>{customer.address}</dd>
            </div>
            <div>
              <dt>City</dt>
              <dd>{customer.city}</dd>
            </div>
            <div>
              <dt>Postal Code</dt>
              <dd>{customer.postalCode}</dd>
            </div>
            {customer.orderNotes && (
              <div>
                <dt>Order Notes</dt>
                <dd>{customer.orderNotes}</dd>
              </div>
            )}
          </dl>
          <p className="no-payment-note">
            This demo order does not collect payment or send customer details
            anywhere.
          </p>
          <Link className="btn btn-dark continue-shopping-button" to="/?screen=collection">
            Continue shopping
          </Link>
        </section>
        <OrderSummary
          items={order.items}
          shippingFee={order.shippingFee}
          subtotal={order.subtotal}
          total={order.total}
        />
      </div>
    </main>
  );
}

export default OrderConfirmation;
