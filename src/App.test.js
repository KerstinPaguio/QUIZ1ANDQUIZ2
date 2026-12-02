import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('switches to the selected color photo and carries it into the bag', () => {
  render(<App />);

  fireEvent.click(
    screen.getByRole('button', { name: 'View Slim-Fit Short-Sleeve Top' }),
  );
  fireEvent.click(screen.getByRole('button', { name: 'Off White' }));

  const productImage = screen.getByRole('img', {
    name: 'Slim-Fit Short-Sleeve Top in Off White',
  });
  expect(productImage).toHaveAttribute(
    'src',
    'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/18.png?v=1786284803',
  );
  expect(screen.getByText('Off White')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'M' }));
  fireEvent.click(screen.getByRole('button', { name: /add to bag/i }));

  expect(screen.getByText('Color: Off White')).toBeInTheDocument();
  expect(screen.getByText('Size: M')).toBeInTheDocument();
  expect(
    screen.getByRole('button', {
      name: 'Increase quantity for Slim-Fit Short-Sleeve Top',
    }),
  ).toBeInTheDocument();
  expect(
    within(screen.getByRole('dialog')).getByRole('img', {
      name: 'Slim-Fit Short-Sleeve Top in Off White',
    }),
  ).toHaveAttribute(
    'src',
    'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/18.png?v=1786284803',
  );
});

test('shows at least ten products and updates a catalog card photo by color', () => {
  render(<App />);

  expect(screen.getAllByRole('heading', { level: 3 }).length).toBeGreaterThanOrEqual(
    10,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Off-Duty Joggers: Brown' }));

  expect(
    screen.getByRole('img', { name: 'Off-Duty Joggers in Brown' }),
  ).toHaveAttribute(
    'src',
    'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/OffDutyJoggersBrown.png?v=1794219557',
  );
});

test('shows a single-color product without swatch controls', () => {
  render(<App />);

  fireEvent.click(
    screen.getByRole('button', { name: 'View Off-Duty Motion Bra' }),
  );

  expect(screen.getByText('One color')).toBeInTheDocument();
  expect(
    screen.queryByRole('group', {
      name: 'Choose a color for Off-Duty Motion Bra',
    }),
  ).not.toBeInTheDocument();
});

test('opens the Our Story page and returns to the collection without reloading', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: 'Our story' }));

  expect(
    screen.getByRole('heading', { name: /Everyday pieces, made to feel like you/ }),
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe('/our-story');

  fireEvent.click(screen.getByRole('link', { name: 'Explore the collection' }));

  expect(
    screen.getByRole('heading', { name: 'The Charlotte Folk edit' }),
  ).toBeInTheDocument();
});

test('opens and closes the size guide dialog', () => {
  render(<App />);

  fireEvent.click(
    screen.getByRole('button', { name: 'View Slim-Fit Short-Sleeve Top' }),
  );
  fireEvent.click(screen.getByRole('button', { name: 'Size guide' }));

  const dialog = screen.getByRole('dialog', { name: 'Size guide' });
  expect(within(dialog).getByText('XS')).toBeInTheDocument();
  expect(within(dialog).getByText('2XL')).toBeInTheDocument();

  fireEvent.keyDown(window, { key: 'Escape' });

  expect(screen.queryByRole('dialog', { name: 'Size guide' })).not.toBeInTheDocument();
});
