import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import OrderSummary from './OrderSummary';

const initialCustomer = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  orderNotes: '',
};

const customerFields = [
  {
    name: 'fullName',
    label: 'Full Name',
    type: 'text',
    autoComplete: 'name',
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'phone',
    label: 'Phone Number',
    type: 'tel',
    autoComplete: 'tel',
  },
  {
    name: 'address',
    label: 'Complete Shipping Address',
    type: 'textarea',
    autoComplete: 'street-address',
    wide: true,
  },
  {
    name: 'city',
    label: 'City',
    type: 'text',
    autoComplete: 'address-level2',
  },
  {
    name: 'postalCode',
    label: 'Postal Code',
    type: 'text',
    autoComplete: 'postal-code',
  },
  {
    name: 'orderNotes',
    label: 'Order Notes',
    type: 'textarea',
    optional: true,
    wide: true,
  },
];

function validateCustomer(customer) {
  const errors = {};

  if (customer.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  const phoneDigits = customer.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (customer.address.trim().length < 6) {
    errors.address = 'Enter your complete shipping address.';
  }
  if (customer.city.trim().length < 2) {
    errors.city = 'Enter your city.';
  }
  if (!/^[A-Za-z0-9 -]{3,12}$/.test(customer.postalCode.trim())) {
    errors.postalCode = 'Enter a valid postal code.';
  }

  return errors;
}

function CustomerField({ field, value, error, onChange }) {
  const fieldId = `checkout-${field.name}`;
  const errorId = `${fieldId}-error`;
  const sharedProps = {
    id: fieldId,
    name: field.name,
    value,
    onChange: (event) => onChange(field.name, event.target.value),
    autoComplete: field.autoComplete,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    'aria-required': !field.optional,
    required: !field.optional,
  };

  return (
    <div
      className={`checkout-field${field.wide ? ' checkout-field-wide' : ''}`}
    >
      <label htmlFor={fieldId}>
        {field.label}
        {field.optional ? (
          <span className="optional-label">Optional</span>
        ) : (
          <span className="required-mark" aria-hidden="true"> *</span>
        )}
      </label>
      {field.type === 'textarea' ? (
        <textarea
          {...sharedProps}
          rows={field.name === 'address' ? 3 : 2}
        />
      ) : (
        <input {...sharedProps} type={field.type} />
      )}
      {error && (
        <p className="field-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function CheckoutPage() {
  const navigate = useNavigate();
  const {
    items,
    subtotal,
    shippingFee,
    total,
    clearCart,
    setLastOrder,
  } = useCart();
  const [customer, setCustomer] = useState(initialCustomer);
  const [errors, setErrors] = useState({});

  function updateCustomer(name, value) {
    setCustomer((currentCustomer) => ({
      ...currentCustomer,
      [name]: value,
    }));
    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: undefined,
    }));
  }

  function placeOrder(event) {
    event.preventDefault();
    const validationErrors = validateCustomer(customer);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const orderNumber = `CF-${Date.now()
      .toString(36)
      .toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const order = {
      orderNumber,
      customer: { ...customer },
      items: items.map((item) => ({ ...item })),
      subtotal,
      shippingFee,
      total,
    };

    setLastOrder(order);
    clearCart();
    navigate(`/order-confirmation/${orderNumber}`, { state: { order } });
  }

  if (items.length === 0) {
    return (
      <main className="checkout-page container-fluid">
        <div className="empty-checkout">
          <p className="eyebrow">Nothing to check out just yet</p>
          <h1>Your bag is taking a little breather.</h1>
          <p>Add a piece to your bag and it will be waiting here.</p>
          <Link className="btn btn-dark checkout-button" to="/?screen=collection">
            Browse the collection
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page container-fluid">
      <div className="checkout-heading">
        <p className="eyebrow">Charlotte Folk · Checkout</p>
        <h1>Your details,<br />then you’re all set.</h1>
        <p>No payment is collected in this demo checkout.</p>
      </div>
      <div className="checkout-layout">
        <form className="checkout-form" noValidate onSubmit={placeOrder}>
          <div className="checkout-form-heading">
            <h2>Contact &amp; delivery</h2>
            <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
          </div>
          <div className="checkout-fields">
            {customerFields.map((field) => (
              <CustomerField
                error={errors[field.name]}
                field={field}
                key={field.name}
                onChange={updateCustomer}
                value={customer[field.name]}
              />
            ))}
          </div>
          <button className="btn btn-dark place-order-button" type="submit">
            Place order
          </button>
          <Link className="return-to-bag" to="/?screen=collection">
            Continue shopping
          </Link>
        </form>
        <OrderSummary
          items={items}
          shippingFee={shippingFee}
          subtotal={subtotal}
          total={total}
        />
      </div>
    </main>
  );
}

export default CheckoutPage;
