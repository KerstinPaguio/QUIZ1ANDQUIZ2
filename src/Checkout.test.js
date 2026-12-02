import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

function addSlimFitTopToBag() {
  fireEvent.click(
    screen.getByRole('button', { name: 'View Slim-Fit Short-Sleeve Top' }),
  );
  fireEvent.click(screen.getByRole('button', { name: /Add to bag/ }));
}

test('updates shopping bag quantities and removes items', () => {
  render(<App />);
  addSlimFitTopToBag();

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Increase quantity for Slim-Fit Short-Sleeve Top',
    }),
  );
  expect(screen.getByText('₱150')).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Decrease quantity for Slim-Fit Short-Sleeve Top',
    }),
  );
  fireEvent.click(
    screen.getByRole('button', { name: 'Remove Slim-Fit Short-Sleeve Top' }),
  );
  expect(
    screen.getByText('Your bag is taking a little breather.'),
  ).toBeInTheDocument();
});

test('validates checkout and places a dummy order without payment', () => {
  render(<App />);
  addSlimFitTopToBag();
  fireEvent.click(screen.getByRole('link', { name: 'Continue to checkout' }));

  expect(
    screen.getByRole('heading', { name: /Your details/ }),
  ).toBeInTheDocument();
  expect(screen.getByText('₱150')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Place order' }));
  expect(screen.getByText('Enter your full name.')).toBeInTheDocument();
  expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/Full Name/), {
    target: { value: 'Maya Santos' },
  });
  fireEvent.change(screen.getByLabelText(/Email Address/), {
    target: { value: 'maya@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/Phone Number/), {
    target: { value: '+639171234567' },
  });
  fireEvent.change(screen.getByLabelText(/Complete Shipping Address/), {
    target: { value: '12 Cedar Street' },
  });
  fireEvent.change(screen.getByLabelText(/City/), {
    target: { value: 'Quezon City' },
  });
  fireEvent.change(screen.getByLabelText(/Postal Code/), {
    target: { value: '1100' },
  });
  fireEvent.change(screen.getByLabelText(/Order Notes/), {
    target: { value: 'Please leave at the front desk.' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Place order' }));

  expect(
    screen.getByRole('heading', { name: 'Thank you, Maya.' }),
  ).toBeInTheDocument();
  expect(screen.getByText('Maya Santos')).toBeInTheDocument();
  expect(screen.getByText('Please leave at the front desk.')).toBeInTheDocument();
  expect(screen.getByText('Slim-Fit Short-Sleeve Top')).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: 'Open shopping bag, 0 items' }),
  ).toBeInTheDocument();
  expect(window.location.pathname).toMatch(/^\/order-confirmation\/CF-/);
});
