import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('renders product explorer controls', () => {
  render(<App />);
  expect(screen.getByText(/product explorer/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/search products/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/sort by/i)).toBeInTheDocument();
});

test('opens product details when view button is clicked', () => {
  render(<App />);

  fireEvent.click(screen.getAllByRole('button', { name: /view/i })[0]);

  const dialog = screen.getByRole('dialog');
  expect(within(dialog).getByText(/everyday canvas backpack/i)).toBeInTheDocument();
  expect(within(dialog).getByText(/add to wishlist/i)).toBeInTheDocument();
});
